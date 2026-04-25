# Solar System Texture Sources

All textures are free and open-source. Download and place in the corresponding subdirectory.

## Solar System Scope (CC-BY 4.0 — requires attribution)
https://www.solarsystemscope.com/textures/

Download these files and rename/place as follows:

| Downloaded File | Place As |
|---|---|
| `2k_sun.jpg` | `sun/sun_diffuse_2k.jpg` |
| `2k_mercury.jpg` | `mercury/mercury_diffuse_2k.jpg` |
| `2k_venus_surface.jpg` | `venus/venus_diffuse_2k.jpg` |
| `2k_venus_atmosphere.jpg` | `venus/venus_atmosphere_2k.jpg` |
| `4k_earth_daymap.jpg` | `earth/earth_diffuse_4k.jpg` |
| `2k_earth_normal_map.tif` → convert to jpg | `earth/earth_normal_2k.jpg` |
| `2k_earth_specular_map.tif` → convert to jpg | `earth/earth_specular_2k.jpg` |
| `2k_earth_clouds.jpg` | `earth/earth_clouds_2k.jpg` |
| `2k_mars.jpg` | `mars/mars_diffuse_2k.jpg` |
| `2k_jupiter.jpg` | `jupiter/jupiter_diffuse_2k.jpg` |
| `2k_saturn.jpg` | `saturn/saturn_diffuse_2k.jpg` |
| `2k_uranus.jpg` | `uranus/uranus_diffuse_2k.jpg` |
| `2k_neptune.jpg` | `neptune/neptune_diffuse_2k.jpg` |
| `2k_moon.jpg` | `moon/moon_diffuse_2k.jpg` |

## NASA (Public Domain)
https://nasa3d.arc.nasa.gov/images

- Mars normal map: search "Mars bump map"
- Moon normal map: search "Moon normal map"

## JHT Planetary Pixel Emporium (Free with attribution)
https://planetpixelemporium.com/

- Additional bump/normal maps for all planets

## Attribution (required for Solar System Scope textures)
"Textures from solarsystemscope.com, licensed under CC BY 4.0"

## Performance Note
Convert JPG textures to WebP for ~40% smaller file size on Samsung mobile:
  cwebp -q 85 input.jpg -o output.webp

Then update the paths in src/data/planets.ts to use .webp extension.
