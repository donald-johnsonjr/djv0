uniform sampler2D uRingTexture;
varying vec2 vUv;
varying vec3 vWorldPosition;
uniform float uInnerRadius;
uniform float uOuterRadius;

void main() {
  float dist = length(vWorldPosition.xz);
  float t = (dist - uInnerRadius) / (uOuterRadius - uInnerRadius);
  t = clamp(t, 0.0, 1.0);

  vec4 ringColor = texture2D(uRingTexture, vec2(t, 0.5));
  float edgeFade = smoothstep(0.0, 0.05, t) * smoothstep(1.0, 0.95, t);

  gl_FragColor = vec4(ringColor.rgb * 0.9 + 0.1, ringColor.a * edgeFade * 0.85);
}
