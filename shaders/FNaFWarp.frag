// FNaF warp shader thing
// translated from this tutorial: https://www.youtube.com/watch?v=-Ah8vvXwv5Y

#pragma header

uniform float strength;

void main() {
    vec2 coordinates;
    float pixelDistanceX;
    float pixelDistanceY;
    float offset;
    float direction;

    pixelDistanceX = distance(openfl_TextureCoordv.x, 0.5);
    pixelDistanceY = distance(openfl_TextureCoordv.y, 0.5);

    offset = (pixelDistanceX * 0.2) * pixelDistanceY;

    if (openfl_TextureCoordv.y <= 0.5)
        direction = 1.0;
    else
        direction = -1.0;

    coordinates = vec2(openfl_TextureCoordv.x, openfl_TextureCoordv.y + pixelDistanceX * (offset * strength * direction));

    vec4 color = flixel_texture2D(bitmap, coordinates);
    gl_FragColor = color;
}