uniform vec3 uAtmosphereColor;
uniform float uAtmosphereIntensity;
varying vec3 vNormal;
varying vec3 vViewDir;

void main() {
  float rim = 1.0 - max(dot(vViewDir, vNormal), 0.0);
  rim = pow(rim, 3.5);
  float alpha = rim * uAtmosphereIntensity;
  gl_FragColor = vec4(uAtmosphereColor, alpha);
}
