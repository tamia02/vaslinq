import { Euler, Matrix3, Matrix4, Quaternion, Vector3, type BufferGeometry } from "three";

export function transform() {
  return { position: new Vector3(), rotation: new Euler(), scale: new Vector3(1, 1, 1) };
}

type Pose = ReturnType<typeof transform>;

// The glass scenes share a single shader and a fixed orthographic camera.
// Keep Three's geometry and transforms without shipping a general-purpose renderer.
export function prismRenderer(canvas: HTMLCanvasElement | OffscreenCanvas, vertex: string, fragment: string) {
  const context = canvas.getContext("webgl2", { antialias: true, alpha: true });
  if (!context) throw new Error("WebGL unavailable");
  const gl = context;
  function program() {
    const id = gl.createProgram();
    if (!id) throw new Error("WebGL program unavailable");
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
      const shader = gl.createShader(type);
      if (!shader) throw new Error("WebGL shader unavailable");
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(id, shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(id);
    if (!gl.getProgramParameter(id, gl.LINK_STATUS)) {
      gl.deleteProgram(id);
      throw new Error("Glass shader failed to link");
    }
    const uniform = (key: string) => gl.getUniformLocation(id, key);
    gl.useProgram(id);
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.enable(gl.CULL_FACE);
    const projection = new Matrix4().makeOrthographic(-4.6, 4.6, 4.6, -4.6, .1, 30);
    gl.uniformMatrix4fv(uniform("projectionMatrix"), false, projection.elements);
    return { id, model: uniform("modelViewMatrix"), normal: uniform("normalMatrix"),
      tint: uniform("bead"), logo: uniform("logoTile") };
  }

  const meshes = new Map<BufferGeometry, ReturnType<typeof upload>>();
  function upload(geometry: BufferGeometry) {
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const buffers: WebGLBuffer[] = [];
    function store(target: number, data: ArrayBufferView) {
      const buffer = gl.createBuffer();
      if (!buffer) throw new Error("WebGL buffer unavailable");
      buffers.push(buffer);
      gl.bindBuffer(target, buffer);
      gl.bufferData(target, data, gl.STATIC_DRAW);
    }
    ["position", "normal", "uv"].forEach((name, i) => {
      const attribute = geometry.getAttribute(name);
      store(gl.ARRAY_BUFFER, attribute.array);
      gl.enableVertexAttribArray(i);
      gl.vertexAttribPointer(i, attribute.itemSize, gl.FLOAT, false, 0, 0);
    });
    const index = geometry.index;
    if (index) store(gl.ELEMENT_ARRAY_BUFFER, index.array);
    gl.bindVertexArray(null);
    return { vao, buffers };
  }

  let shader = program();
  const rotation = new Quaternion(), model = new Matrix4(), normal = new Matrix3();
  const view = new Matrix4().makeTranslation(0, 0, -12), group = new Matrix4();
  const compose = (matrix: Matrix4, pose: Pose) =>
    matrix.compose(pose.position, rotation.setFromEuler(pose.rotation), pose.scale);

  function lost(event: Event) { event.preventDefault(); }
  function restored() {
    shader = program();
    meshes.clear();
  }
  canvas.addEventListener("webglcontextlost", lost);
  canvas.addEventListener("webglcontextrestored", restored);

  return {
    resize(size: number) {
      if (canvas.width !== size || canvas.height !== size) canvas.width = canvas.height = size;
    },
    begin(pose: Pose) {
      if (gl.isContextLost()) return false;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      compose(group, pose).premultiply(view);
      return true;
    },
    draw(mesh: Pose & { geometry: BufferGeometry; tint: number }, inGroup: boolean, logo: boolean) {
      const geometry = mesh.geometry;
      let data = meshes.get(geometry);
      if (!data) {
        data = upload(geometry);
        meshes.set(geometry, data);
      }
      compose(model, mesh).premultiply(inGroup ? group : view);
      gl.uniformMatrix4fv(shader.model, false, model.elements);
      gl.uniformMatrix3fv(shader.normal, false, normal.getNormalMatrix(model).elements);
      gl.uniform1f(shader.tint, mesh.tint);
      gl.uniform1i(shader.logo, logo ? 1 : 0);
      gl.bindVertexArray(data.vao);
      const index = geometry.index;
      if (index) gl.drawElements(gl.TRIANGLES, index.count, index.array instanceof Uint32Array ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT, 0);
      else gl.drawArrays(gl.TRIANGLES, 0, geometry.getAttribute("position").count);
    },
    dispose() {
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", restored);
      gl.bindVertexArray(null);
      for (const { vao, buffers } of meshes.values()) {
        gl.deleteVertexArray(vao);
        for (const buffer of buffers) gl.deleteBuffer(buffer);
      }
      meshes.clear();
      gl.useProgram(null);
      gl.deleteProgram(shader.id);
    },
  };
}
