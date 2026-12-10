const JavaClass = Java.type("java.lang.Class")
const tryGetJavaType = (path) => {
    const javaType = Java.type(path)
    if (!(javaType?.["class"] instanceof JavaClass)) throw new Error(`Java type ${path} not found.`)
    return javaType
}

const ZRenderUtils = tryGetJavaType("org.zephy.zrenderlib.RenderUtils")
const ZWorldRenderer = tryGetJavaType("org.zephy.zrenderlib.WorldRenderer").INSTANCE
const ZGUIRenderer = tryGetJavaType("org.zephy.zrenderlib.GUIRenderer").INSTANCE
const ZImage = tryGetJavaType("org.zephy.zrenderlib.Image")

export const GetRenderUtils = () => {
    return ZRenderUtils
}
export const GetWorldRenderer = () => {
    return ZWorldRenderer
}
export const GetGUIRenderer = () => {
    return ZGUIRenderer
}
export const GetImage = () => {
    return ZImage
}
export const GetScreen = () => {
    return ZRenderUtils.screen
}

export const GradientDirection = {
    TOP_TO_BOTTOM: ZRenderUtils.GradientDirection.TOP_TO_BOTTOM,
    BOTTOM_TO_TOP: ZRenderUtils.GradientDirection.BOTTOM_TO_TOP,
    LEFT_TO_RIGHT: ZRenderUtils.GradientDirection.LEFT_TO_RIGHT,
    RIGHT_TO_LEFT: ZRenderUtils.GradientDirection.RIGHT_TO_LEFT,
    TOP_LEFT_TO_BOTTOM_RIGHT: ZRenderUtils.GradientDirection.TOP_LEFT_TO_BOTTOM_RIGHT,
    TOP_RIGHT_TO_BOTTOM_LEFT: ZRenderUtils.GradientDirection.TOP_RIGHT_TO_BOTTOM_LEFT,
    BOTTOM_LEFT_TO_TOP_RIGHT: ZRenderUtils.GradientDirection.BOTTOM_LEFT_TO_TOP_RIGHT,
    BOTTOM_RIGHT_TO_TOP_LEFT: ZRenderUtils.GradientDirection.BOTTOM_RIGHT_TO_TOP_LEFT,
}
export const FlattenRoundedRectCorner = {
    NONE: ZRenderUtils.FLAT_NONE,
    TOP_LEFT: ZRenderUtils.FLAT_TOP_LEFT,
    TOP_RIGHT: ZRenderUtils.FLAT_TOP_RIGHT,
    BOTTOM_LEFT: ZRenderUtils.FLAT_BOTTOM_LEFT,
    BOTTOM_RIGHT: ZRenderUtils.FLAT_BOTTOM_RIGHT,
}
export const TOP_FLAT_CORNERS = ZRenderUtils.TOP_FLAT_CORNERS
export const BOTTOM_FLAT_CORNERS = ZRenderUtils.BOTTOM_FLAT_CORNERS
export const LEFT_FLAT_CORNERS = ZRenderUtils.LEFT_FLAT_CORNERS
export const RIGHT_FLAT_CORNERS = ZRenderUtils.RIGHT_FLAT_CORNERS
export const ALL_FLAT_CORNERS = ZRenderUtils.ALL_FLAT_CORNERS
export const RenderType = {
    WORLD: 0,
    GUI: 1,
}
export const getScreenSize = () => {
    const screen = GetScreen()
    return {
        width: screen.getWidth(),
        height: screen.getHeight(),
    }
}
export const getGUIScale = () => {
    return GetScreen().getScale()
}

// RenderUtils
export const BLACK = ZRenderUtils.BLACK
export const DARK_BLUE = ZRenderUtils.DARK_BLUE
export const DARK_GREEN = ZRenderUtils.DARK_GREEN
export const DARK_AQUA = ZRenderUtils.DARK_AQUA
export const DARK_RED = ZRenderUtils.DARK_RED
export const DARK_PURPLE = ZRenderUtils.DARK_PURPLE
export const GOLD = ZRenderUtils.GOLD
export const LIGHT_GRAY = ZRenderUtils.GRAY
export const DARK_GRAY = ZRenderUtils.DARK_GRAY
export const BLUE = ZRenderUtils.BLUE
export const GREEN = ZRenderUtils.GREEN
export const AQUA = ZRenderUtils.AQUA
export const RED = ZRenderUtils.RED
export const LIGHT_PURPLE = ZRenderUtils.LIGHT_PURPLE
export const YELLOW = ZRenderUtils.YELLOW
export const WHITE = ZRenderUtils.WHITE
export const getRGBAColorList0_1 = (color) => ZRenderUtils.RenderColor.fromLongRGBA(color).getRGBA()
export const getRGBAColorList255 = (color) => ZRenderUtils.RenderColor.fromLongRGBA(color).getIntComponentsRGBA()
export const getRGBAColor = (r, g, b, a = 255) => new ZRenderUtils.RenderColor(r, g, b, a)
export const getARGBColor = (a, r, g, b) => new ZRenderUtils.RenderColor(r, g, b, a)
export const getRGBAColorFromHex = (hex) => ZRenderUtils.RenderColor.fromHex(hex)
export const getARGBColorFromHex = (hex) => ZRenderUtils.RenderColor.fromHex(hex)
export const getStringWidth = (text) => {
    if (text == null) return 0
    return ZRenderUtils.getStringWidth(text)
}
export const calculateCenter = (x1, y1, z1, x2, y2, z2) => {
    return {
        centerX: (x1 + x2) / 2,
        centerY: (y1 + y2) / 2,
        centerZ: (z1 + z2) / 2,
        sizeX: Math.abs(x2 - x1),
        sizeY: Math.abs(y2 - y1),
        sizeZ: Math.abs(z2 - z1),
    }
}
export const isVisible = (x, y, z) => {
    return ZRenderUtils.isVisible(x, y, z)
}
export const splitText = (text, maxWidth) => {
    if (typeof text == "string") text = ZRenderUtils.getFormattedTextFromString(text)
    return ZRenderUtils.splitText(text, maxWidth)
}
export const enableScaledScissor = (drawContext, x, y, width, height) => {
    enableScissor(drawContext, x, y, width, height)
}
export const enableScissor = (drawContext, x, y, width, height) => {
    ZRenderUtils.enableScissor(drawContext, x, y, width, height)
}
export const disableScissor = (drawContext) => {
    ZRenderUtils.disableScissor(drawContext)
}

// WorldRenderer
export const drawWorldStringRGBA = (text, x, y, z, r = 255, g = 255, b = 255, a = 255, scale = 1, renderBackground = false, centered = false, textShadow = true, disableDepth = false, maxWidth = 512) => {
    if (!text) return
    ZWorldRenderer.drawStringRGBA(text, x, y, z, r, g, b, a, scale, renderBackground, centered, textShadow, disableDepth, maxWidth)
}
export const drawWorldString = (text, x, y, z, color = WHITE, scale = 1, renderBackground = false, centered = false, textShadow = true, disableDepth = false, maxWidth = 512) => {
    if (!text) return
    if (color instanceof Array) color = getRGBAColor(...color).getLong()
    ZWorldRenderer.drawString(text, x, y, z, color, scale, renderBackground, centered, textShadow, disableDepth, maxWidth)
}
export const drawWorldTextRGBA = (text, x, y, z, r = 255, g = 255, b = 255, a = 255, scale = 1, renderBackground = false, centered = false, textShadow = true, disableDepth = false, maxWidth = 512) => {
    if (!text) return
    ZWorldRenderer.drawTextRGBA(text, x, y, z, r, g, b, a, scale, renderBackground, centered, textShadow, disableDepth, maxWidth)
}
export const drawWorldText = (text, x, y, z, color = WHITE, scale = 1, renderBackground = false, centered = false, textShadow = true, disableDepth = false, maxWidth = 512) => {
    if (!text) return
    if (color instanceof Array) color = getRGBAColor(...color).getLong()
    ZWorldRenderer.drawText(text, x, y, z, color, scale, renderBackground, centered, textShadow, disableDepth, maxWidth)
}
export const drawWorldLineRGBA = (startX, startY, startZ, endX, endY, endZ, r = 255, g = 255, b = 255, a = 255, disableDepth = false, lineThickness = 1) => {
    ZWorldRenderer.drawLineRGBA(startX, startY, startZ, endX, endY, endZ, r, g, b, a, disableDepth, lineThickness)
}
export const drawWorldLine = (startX, startY, startZ, endX, endY, endZ, color = WHITE, disableDepth = false, lineThickness = 1) => {
    if (color instanceof Array) color = getRGBAColor(...color).getLong()
    ZWorldRenderer.drawLine(startX, startY, startZ, endX, endY, endZ, color, disableDepth, lineThickness)
}
export const drawSimpleWireframeCubeRGBA = (x, y, z, size = 1, r = 255, g = 255, b = 255, a = 255, disableDepth = false, lineThickness = 1) => {
    ZWorldRenderer.drawSimpleWireframeCubeRGBA(x, y, z, size, r, g, b, a, disableDepth, lineThickness)
}
export const drawSimpleWireframeCube = (x, y, z, size = 1, color = WHITE, disableDepth = false, lineThickness = 1) => {
    if (color instanceof Array) color = getRGBAColor(...color).getLong()
    ZWorldRenderer.drawSimpleWireframeCube(x, y, z, size, color, disableDepth, lineThickness)
}
export const drawWireframeBoxRGBA = (x, y, z, width = 1, height = 1, depth = 1, r = 255, g = 255, b = 255, a = 255, disableDepth = false, lineThickness = 1) => {
    ZWorldRenderer.drawWireframeBoxRGBA(x, y, z, width, height, depth, r, g, b, a, disableDepth, lineThickness)
}
export const drawWireframeBox = (x, y, z, width = 1, height = 1, depth = 1, color = WHITE, disableDepth = false, lineThickness = 1) => {
    if (color instanceof Array) color = getRGBAColor(...color).getLong()
    ZWorldRenderer.drawWireframeBox(x, y, z, width, height, depth, color, disableDepth, lineThickness)
}
export const drawSimpleSolidCubeRGBA = (x, y, z, size = 1, r = 255, g = 255, b = 255, a = 255, disableDepth = false) => {
    ZWorldRenderer.drawSimpleSolidCubeRGBA(x, y, z, size, r, g, b, a, disableDepth)
}
export const drawSimpleSolidCube = (x, y, z, size = 1, color = WHITE, disableDepth = false) => {
    if (color instanceof Array) color = getRGBAColor(...color).getLong()
    ZWorldRenderer.drawSimpleSolidCube(x, y, z, size, color, disableDepth)
}
export const drawSolidBoxRGBA = (x, y, z, width = 1, height = 1, depth = 1, r = 255, g = 255, b = 255, a = 255, disableDepth = false) => {
    ZWorldRenderer.drawSolidBoxRGBA(x, y, z, width, height, depth, r, g, b, a, disableDepth)
}
export const drawSolidBox = (x, y, z, width = 1, height = 1, depth = 1, color = WHITE, disableDepth = false) => {
    if (color instanceof Array) color = getRGBAColor(...color).getLong()
    ZWorldRenderer.drawSolidBox(x, y, z, width, height, depth, color, disableDepth)
}
export const drawBoxRGBA = (x, y, z, width = 1, height = 1, depth = 1, r = 255, g = 255, b = 255, a = 255, disableDepth = false, wireframe = false, lineThickness = 1) => {
    ZWorldRenderer.drawBoxRGBA(x, y, z, width, height, depth, r, g, b, a, disableDepth, wireframe, lineThickness)
}
export const drawBox = (x, y, z, width = 1, height = 1, depth = 1, color = WHITE, disableDepth = false, wireframe = false, lineThickness = 1) => {
    if (color instanceof Array) color = getRGBAColor(...color).getLong()
    ZWorldRenderer.drawBox(x, y, z, width, height, depth, color, disableDepth, wireframe, lineThickness)
}
export const drawSimpleSolidSphereRGBA = (x, y, z, radius = 1, r = 255, g = 255, b = 255, a = 255, segments = 32, disableDepth = false) => {
    ZWorldRenderer.drawSimpleSolidSphereRGBA(x, y, z, radius, r, g, b, a, segments, disableDepth)
}
export const drawSimpleSolidSphere = (x, y, z, radius = 1, color = WHITE, segments = 32, disableDepth = false) => {
    if (color instanceof Array) color = getRGBAColor(...color).getLong()
    ZWorldRenderer.drawSimpleSolidSphere(x, y, z, radius, color, segments, disableDepth)
}
export const drawSolidSphereRGBA = (x, y, z, xScale = 1, yScale = 1, zScale = 1, r = 255, g = 255, b = 255, a = 255, segments = 32, disableDepth = false) => {
    ZWorldRenderer.drawSolidSphereRGBA(x, y, z, xScale, yScale, zScale, r, g, b, a, segments, disableDepth)
}
export const drawSolidSphere = (x, y, z, xScale = 1, yScale = 1, zScale = 1, color = WHITE, segments = 32, disableDepth = false) => {
    if (color instanceof Array) color = getRGBAColor(...color).getLong()
    ZWorldRenderer.drawSolidSphere(x, y, z, xScale, yScale, zScale, color, segments, disableDepth)
}
export const drawSimpleWireframeSphereRGBA = (x, y, z, radius = 1, r = 255, g = 255, b = 255, a = 255, segments = 32, disableDepth = false, lineThickness = 1) => {
    ZWorldRenderer.drawSimpleWireframeSphereRGBA(x, y, z, radius, r, g, b, a, segments, disableDepth, lineThickness)
}
export const drawSimpleWireframeSphere = (x, y, z, radius = 1, color = WHITE, segments = 32, disableDepth = false, lineThickness = 1) => {
    if (color instanceof Array) color = getRGBAColor(...color).getLong()
    ZWorldRenderer.drawSimpleWireframeSphere(x, y, z, radius, color, segments, disableDepth, lineThickness)
}
export const drawWireframeSphereRGBA = (x, y, z, xRadius = 1, yRadius = 1, zRadius = 1, r = 255, g = 255, b = 255, a = 255, segments = 32, disableDepth = false, lineThickness = 1) => {
    ZWorldRenderer.drawWireframeSphereRGBA(x, y, z, xRadius, yRadius, zRadius, r, g, b, a, segments, disableDepth, lineThickness)
}
export const drawWireframeSphere = (x, y, z, xRadius = 1, yRadius = 1, zRadius = 1, color = WHITE, segments = 32, disableDepth = false, lineThickness = 1) => {
    if (color instanceof Array) color = getRGBAColor(...color).getLong()
    ZWorldRenderer.drawWireframeSphere(x, y, z, xRadius, yRadius, zRadius, color, segments, disableDepth, lineThickness)
}
export const drawSphereRGBA = (x, y, z, xRadius = 1, yRadius = 1, zRadius = 1, r = 255, g = 255, b = 255, a = 255, segments = 32, disableDepth = false, wireframe = false, lineThickness = 1) => {
    ZWorldRenderer.drawSphereRGBA(x, y, z, xRadius, yRadius, zRadius, r, g, b, a, segments, disableDepth, wireframe, lineThickness)
}
export const drawSphere = (x, y, z, xRadius = 1, yRadius = 1, zRadius = 1, color = WHITE, segments = 32, disableDepth = false, wireframe = false, lineThickness = 1) => {
    if (color instanceof Array) color = getRGBAColor(...color).getLong()
    ZWorldRenderer.drawSphere(x, y, z, xRadius, yRadius, zRadius, color, segments, disableDepth, wireframe, lineThickness)
}
export const drawSolidConeRGBA = (x, y, z, radius = 1, height = 1, r = 255, g = 255, b = 255, a = 255, segments = 64, disableDepth = false) => {
    ZWorldRenderer.drawSolidConeRGBA(x, y, z, radius, height, r, g, b, a, segments, disableDepth)
}
export const drawSolidCone = (x, y, z, radius = 1, height = 1, color = WHITE, segments = 64, disableDepth = false) => {
    if (color instanceof Array) color = getRGBAColor(...color).getLong()
    ZWorldRenderer.drawSolidCone(x, y, z, radius, height, color, segments, disableDepth)
}
export const drawWireframeConeRGBA = (x, y, z, radius = 1, height = 1, r = 255, g = 255, b = 255, a = 255, segments = 64, disableDepth = false, lineThickness = 1) => {
    ZWorldRenderer.drawWireframeConeRGBA(x, y, z, radius, height, r, g, b, a, segments, disableDepth, lineThickness)
}
export const drawWireframeCone = (x, y, z, radius = 1, height = 1, color = WHITE, segments = 64, disableDepth = false, lineThickness = 1) => {
    if (color instanceof Array) color = getRGBAColor(...color).getLong()
    ZWorldRenderer.drawWireframeCone(x, y, z, radius, height, color, segments, disableDepth, lineThickness)
}
export const drawConeRGBA = (x, y, z, radius = 1, height = 1, r = 255, g = 255, b = 255, a = 255, segments = 64, disableDepth = false, wireframe = false, lineThickness = 1) => {
    ZWorldRenderer.drawConeRGBA(x, y, z, radius, height, r, g, b, a, segments, disableDepth, wireframe, lineThickness)
}
export const drawCone = (x, y, z, radius = 1, height = 1, color = WHITE, segments = 64, disableDepth = false, wireframe = false, lineThickness = 1) => {
    if (color instanceof Array) color = getRGBAColor(...color).getLong()
    ZWorldRenderer.drawCone(x, y, z, radius, height, color, segments, disableDepth, wireframe, lineThickness)
}
export const drawSimpleSolidCylinderRGBA = (x, y, z, radius = 1, height = 2, r = 255, g = 255, b = 255, a = 255, segments = 64, disableDepth = false) => {
    ZWorldRenderer.drawSimpleSolidCylinderRGBA(x, y, z, radius, height, r, g, b, a, segments, disableDepth)
}
export const drawSimpleSolidCylinder = (x, y, z, radius = 1, height = 2, color = WHITE, segments = 64, disableDepth = false) => {
    if (color instanceof Array) color = getRGBAColor(...color).getLong()
    ZWorldRenderer.drawSimpleSolidCylinder(x, y, z, radius, height, color, segments, disableDepth)
}
export const drawSolidCylinderRGBA = (x, y, z, topRadius = 1, bottomRadius = 1, height = 2, r = 255, g = 255, b = 255, a = 255, segments = 64, disableDepth = false) => {
    ZWorldRenderer.drawSolidCylinderRGBA(x, y, z, topRadius, bottomRadius, height, r, g, b, a, segments, disableDepth)
}
export const drawSolidCylinder = (x, y, z, topRadius = 1, bottomRadius = 1, height = 2, color = WHITE, segments = 64, disableDepth = false) => {
    if (color instanceof Array) color = getRGBAColor(...color).getLong()
    ZWorldRenderer.drawSolidCylinder(x, y, z, topRadius, bottomRadius, height, color, segments, disableDepth)
}
export const drawSimpleWireframeCylinderRGBA = (x, y, z, radius = 1, height = 2, r = 255, g = 255, b = 255, a = 255, segments = 64, disableDepth = false, lineThickness = 1) => {
    ZWorldRenderer.drawSimpleWireframeCylinderRGBA(x, y, z, radius, height, r, g, b, a, segments, disableDepth, lineThickness)
}
export const drawSimpleWireframeCylinder = (x, y, z, radius = 1, height = 2, color = WHITE, segments = 64, disableDepth = false, lineThickness = 1) => {
    if (color instanceof Array) color = getRGBAColor(...color).getLong()
    ZWorldRenderer.drawSimpleWireframeCylinder(x, y, z, radius, height, color, segments, disableDepth, lineThickness)
}
export const drawWireframeCylinderRGBA = (x, y, z, topRadius = 1, bottomRadius = 1, height = 2, r = 255, g = 255, b = 255, a = 255, segments = 64, disableDepth = false, lineThickness = 1) => {
    ZWorldRenderer.drawWireframeCylinderRGBA(x, y, z, topRadius, bottomRadius, height, r, g, b, a, segments, disableDepth, lineThickness)
}
export const drawWireframeCylinder = (x, y, z, topRadius = 1, bottomRadius = 1, height = 2, color = WHITE, segments = 64, disableDepth = false, lineThickness = 1) => {
    if (color instanceof Array) color = getRGBAColor(...color).getLong()
    ZWorldRenderer.drawWireframeCylinder(x, y, z, topRadius, bottomRadius, height, color, segments, disableDepth, lineThickness)
}
export const drawSimpleCylinderRGBA = (x, y, z, radius = 1, height = 2, r = 255, g = 255, b = 255, a = 255, segments = 64, disableDepth = false, wireframe = false, lineThickness = 1) => {
    ZWorldRenderer.drawSimpleCylinderRGBA(x, y, z, radius, height, r, g, b, a, segments, disableDepth, wireframe, lineThickness)
}
export const drawSimpleCylinder = (x, y, z, radius = 1, height = 2, color = WHITE, segments = 64, disableDepth = false, wireframe = false, lineThickness = 1) => {
    if (color instanceof Array) color = getRGBAColor(...color).getLong()
    ZWorldRenderer.drawSimpleCylinder(x, y, z, radius, height, color, segments, disableDepth, wireframe, lineThickness)
}
export const drawCylinderRGBA = (x, y, z, topRadius = 1, bottomRadius = 1, height = 2, r = 255, g = 255, b = 255, a = 255, segments = 64, disableDepth = false, wireframe = false, lineThickness = 1) => {
    ZWorldRenderer.drawCylinderRGBA(x, y, z, topRadius, bottomRadius, height, r, g, b, a, segments, disableDepth, wireframe, lineThickness)
}
export const drawCylinder = (x, y, z, topRadius = 1, bottomRadius = 1, height = 2, color = WHITE, segments = 64, disableDepth = false, wireframe = false, lineThickness = 1) => {
    if (color instanceof Array) color = getRGBAColor(...color).getLong()
    ZWorldRenderer.drawCylinder(x, y, z, topRadius, bottomRadius, height, color, segments, disableDepth, wireframe, lineThickness)
}
export const drawSimpleSolidPyramidRGBA = (x, y, z, size = 1, r = 255, g = 255, b = 255, a = 255, disableDepth = false) => {
    ZWorldRenderer.drawSimpleSolidPyramidRGBA(x, y, z, size, r, g, b, a, disableDepth)
}
export const drawSimpleSolidPyramid = (x, y, z, size = 1, color = WHITE, disableDepth = false) => {
    if (color instanceof Array) color = getRGBAColor(...color).getLong()
    ZWorldRenderer.drawSimpleSolidPyramid(x, y, z, size, color, disableDepth)
}
export const drawSolidPyramidRGBA = (x, y, z, xScale = 1, yScale = 1, zScale = 1, r = 255, g = 255, b = 255, a = 255, disableDepth = false) => {
    ZWorldRenderer.drawSolidPyramidRGBA(x, y, z, xScale, yScale, zScale, r, g, b, a, disableDepth)
}
export const drawSolidPyramid = (x, y, z, xScale = 1, yScale = 1, zScale = 1, color = WHITE, disableDepth = false) => {
    if (color instanceof Array) color = getRGBAColor(...color).getLong()
    ZWorldRenderer.drawSolidPyramid(x, y, z, xScale, yScale, zScale, color, disableDepth)
}
export const drawSimpleWireframePyramidRGBA = (x, y, z, size = 1, r = 255, g = 255, b = 255, a = 255, disableDepth = false, lineThickness = 1) => {
    ZWorldRenderer.drawSimpleWireframePyramidRGBA(x, y, z, size, r, g, b, a, disableDepth, lineThickness)
}
export const drawSimpleWireframePyramid = (x, y, z, size = 1, color = WHITE, disableDepth = false, lineThickness = 1) => {
    if (color instanceof Array) color = getRGBAColor(...color).getLong()
    ZWorldRenderer.drawSimpleWireframePyramid(x, y, z, size, color, disableDepth, lineThickness)
}
export const drawWireframePyramidRGBA = (x, y, z, xScale = 1, yScale = 1, zScale = 1, r = 255, g = 255, b = 255, a = 255, disableDepth = false, lineThickness = 1) => {
    ZWorldRenderer.drawWireframePyramidRGBA(x, y, z, xScale, yScale, zScale, r, g, b, a, disableDepth, lineThickness)
}
export const drawWireframePyramid = (x, y, z, xScale = 1, yScale = 1, zScale = 1, color = WHITE, disableDepth = false, lineThickness = 1) => {
    if (color instanceof Array) color = getRGBAColor(...color).getLong()
    ZWorldRenderer.drawWireframePyramid(x, y, z, xScale, yScale, zScale, color, disableDepth, lineThickness)
}
export const drawPyramidRGBA = (x, y, z, xScale = 1, yScale = 1, zScale = 1, r = 255, g = 255, b = 255, a = 255, disableDepth = false, wireframe = false, lineThickness = 1) => {
    ZWorldRenderer.drawPyramidRGBA(x, y, z, xScale, yScale, zScale, r, g, b, a, disableDepth, wireframe, lineThickness)
}
export const drawPyramid = (x, y, z, xScale = 1, yScale = 1, zScale = 1, color = WHITE, disableDepth = false, wireframe = false, lineThickness = 1) => {
    if (color instanceof Array) color = getRGBAColor(...color).getLong()
    ZWorldRenderer.drawPyramid(x, y, z, xScale, yScale, zScale, color, disableDepth, wireframe, lineThickness)
}
export const drawTracerRGBA = (partialTicks, x, y, z, r = 255, g = 255, b = 255, a = 255, disableDepth = false, lineThickness = 1) => {
    ZWorldRenderer.drawTracerRGBA(partialTicks, x, y, z, r, g, b, a, disableDepth, lineThickness)
}
export const drawTracer = (partialTicks, x, y, z, color = WHITE, disableDepth = false, lineThickness = 1) => {
    if (color instanceof Array) color = getRGBAColor(...color).getLong()
    ZWorldRenderer.drawTracer(partialTicks, x, y, z, color, disableDepth, lineThickness)
}
export const GetEntityInterpolatedPosition = (partialTicks, entity) => {
    const renderTicks = Client.getMinecraft().deltaTracker.getGameTimeDeltaPartialTick(true)
    const lastX = entity.getLastX()
    const lastY = entity.getLastY()
    const lastZ = entity.getLastZ()
    return {
        x: lastX + (entity.getX() - lastX) * renderTicks,
        y: lastY + (entity.getY() - lastY) * renderTicks,
        z: lastZ + (entity.getZ() - lastZ) * renderTicks,
    }
}
export const drawEntityNametagRGBA = (partialTicks, entity, r = 255, g = 255, b = 255, a = 255, scale = 1, renderBackground = false, centered = false, textShadow = true, disableDepth = false, maxWidth = 512) => {
    const color = getRGBAColor(r, g, b, a).getLong()
    drawEntityNametag(partialTicks, entity, color, scale, renderBackground, centered, textShadow, disableDepth, maxWidth)
}
export const drawEntityNametag = (partialTicks, entity, color = WHITE, scale = 1, renderBackground = false, centered = false, textShadow = true, disableDepth = false, maxWidth = 512) => {
    const { x, y, z } = GetEntityInterpolatedPosition(partialTicks, entity)
    drawWorldString(
        entity.getName(),
        x,
        y + entity.getHeight() + 0.5,
        z,
        color,
        scale,
        renderBackground,
        centered,
        textShadow,
        disableDepth,
        maxWidth,
    )
}
export const drawEntityTracerRGBA = (partialTicks, entity, r = 255, g = 255, b = 255, a = 255, disableDepth = false, lineThickness = 1) => {
    const color = getRGBAColor(r, g, b, a).getLong()
    drawEntityTracer(partialTicks, entity, color, disableDepth, lineThickness)
}
export const drawEntityTracer = (partialTicks, entity, color = WHITE, disableDepth = false, lineThickness = 1) => {
    const { x, y, z } = GetEntityInterpolatedPosition(partialTicks, entity)
    const height = entity.getHeight()
    if (!disableDepth && !isVisible(x, y + height, z)) return
    drawTracer(
        partialTicks,
        x,
        y + height / 2,
        z,
        color,
        disableDepth,
        lineThickness,
    )
}
export const drawEntityBoxRGBA = (partialTicks, entity, r = 255, g = 255, b = 255, a = 255, disableDepth = false, wireframe = false, lineThickness = 1) => {
    const color = getRGBAColor(r, g, b, a).getLong()
    drawEntityBox(partialTicks, entity, color, disableDepth, wireframe, lineThickness)
}
export const drawEntityBox = (partialTicks, entity, color = WHITE, disableDepth = false, wireframe = false, lineThickness = 1) => {
    const { x, y, z } = GetEntityInterpolatedPosition(partialTicks, entity)
    const width = entity.getWidth() * 1.25
    const height = entity.getHeight()
    drawBox(
        x,
        y + height / 2,
        z,
        width,
        height,
        width,
        color,
        disableDepth,
        wireframe,
        lineThickness,
    )
}

// GUIRenderer
export const drawGUIStringWithShadowRGBA = (drawContext, text, x, y, r = 255, g = 255, b = 255, a = 255, textScale = 1, renderBackground = false, maxWidth = 512) => {
    if (!text) return
    ZGUIRenderer.drawStringWithShadowRGBA(drawContext, text, x, y, r, g, b, a, textScale, renderBackground, maxWidth)
}
export const drawGUIStringWithShadow = (drawContext, text, x, y, color = WHITE, textScale = 1, renderBackground = false, maxWidth = 512) => {
    if (!text) return
    if (color instanceof Array) color = getRGBAColor(...color).getLong()
    ZGUIRenderer.drawStringWithShadow(drawContext, text, x, y, color, textScale, renderBackground, maxWidth)
}
export const drawGUIStringRGBA = (drawContext, text, x, y, r = 255, g = 255, b = 255, a = 255, textScale = 1, renderBackground = false, textShadow = true, maxWidth = 512) => {
    if (!text) return
    ZGUIRenderer.drawStringRGBA(drawContext, text, x, y, r, g, b, a, textScale, renderBackground, textShadow, maxWidth)
}
export const drawGUIString = (drawContext, text, x, y, color = WHITE, textScale = 1, renderBackground = false, textShadow = true, maxWidth = 512) => {
    if (!text) return
    if (color instanceof Array) color = getRGBAColor(...color).getLong()
    ZGUIRenderer.drawString(drawContext, text, x, y, color, textScale, renderBackground, textShadow, maxWidth)
}
export const drawGUITextWithShadowRGBA = (drawContext, text, x, y, r = 255, g = 255, b = 255, a = 255, textScale = 1, renderBackground = false, maxWidth = 512) => {
    if (!text) return
    ZGUIRenderer.drawTextWithShadowRGBA(drawContext, text, x, y, r, g, b, a, textScale, renderBackground, maxWidth)
}
export const drawGUITextWithShadow = (drawContext, text, x, y, color = WHITE, textScale = 1, renderBackground = false, maxWidth = 512) => {
    if (!text) return
    if (color instanceof Array) color = getRGBAColor(...color).getLong()
    ZGUIRenderer.drawTextWithShadow(drawContext, text, x, y, color, textScale, renderBackground, maxWidth)
}
export const drawGUITextRGBA = (drawContext, text, x, y, r = 255, g = 255, b = 255, a = 255, textScale = 1, renderBackground = false, textShadow = true, maxWidth = 512) => {
    if (!text) return
    ZGUIRenderer.drawTextRGBA(drawContext, text, x, y, r, g, b, a, textScale, renderBackground, textShadow, maxWidth)
}
export const drawGUIText = (drawContext, text, x, y, color = WHITE, textScale = 1, renderBackground = false, textShadow = true, maxWidth = 512) => {
    if (!text) return
    if (color instanceof Array) color = getRGBAColor(...color).getLong()
    ZGUIRenderer.drawText(drawContext, text, x, y, color, textScale, renderBackground, textShadow, maxWidth)
}
export const drawGUILineRGBA = (drawContext, startX, startY, endX, endY, r = 255, g = 255, b = 255, a = 255, lineThickness = 1) => {
    ZGUIRenderer.drawLineRGBA(drawContext, startX, startY, endX, endY, r, g, b, a, lineThickness)
}
export const drawGUILine = (drawContext, startX, startY, endX, endY, color = WHITE, lineThickness = 1) => {
    if (color instanceof Array) color = getRGBAColor(...color).getLong()
    ZGUIRenderer.drawLine(drawContext, startX, startY, endX, endY, color, lineThickness)
}
export const drawSquareRGBA = (drawContext, x, y, size, r = 255, g = 255, b = 255, a = 255) => {
    ZGUIRenderer.drawSquareRGBA(drawContext, x, y, size, r, g, b, a)
}
export const drawSquare = (drawContext, x, y, size, color = WHITE) => {
    if (color instanceof Array) color = getRGBAColor(...color).getLong()
    ZGUIRenderer.drawSquare(drawContext, x, y, size, color)
}
export const drawRectRGBA = (drawContext, x, y, width, height, r = 255, g = 255, b = 255, a = 255) => {
    ZGUIRenderer.drawRectRGBA(drawContext, x, y, width, height, r, g, b, a)
}
export const drawRect = (drawContext, x, y, width, height, color = WHITE) => {
    if (color instanceof Array) color = getRGBAColor(...color).getLong()
    ZGUIRenderer.drawRect(drawContext, x, y, width, height, color)
}
export const drawRoundedRectRGBA = (drawContext, x, y, width, height, radius, r = 255, g = 255, b = 255, a = 255, flatCorners = FlattenRoundedRectCorner.NONE, segments = 0) => {
    ZGUIRenderer.drawRoundedRectRGBA(drawContext, x, y, width, height, radius, r, g, b, a, flatCorners, segments)
}
export const drawRoundedRect = (drawContext, x, y, width, height, radius, color = WHITE, flatCorners = FlattenRoundedRectCorner.NONE, segments = 0) => {
    if (color instanceof Array) color = getRGBAColor(...color).getLong()
    ZGUIRenderer.drawRoundedRect(drawContext, x, y, width, height, radius, color, flatCorners, segments)
}
export const drawSimpleGradientRGBA = (drawContext, x, y, width, height, startRed = 255, startGreen = 255, startBlue = 255, startAlpha = 255, endRed = 0, endGreen = 0, endBlue = 0, endAlpha = 255, direction = GradientDirection.TOP_LEFT_TO_BOTTOM_RIGHT) => {
    ZGUIRenderer.drawSimpleGradientRGBA(drawContext, x, y, width, height, startRed, startGreen, startBlue, startAlpha, endRed, endGreen, endBlue, endAlpha, direction)
}
export const drawSimpleGradient = (drawContext, x, y, width, height, startColor = WHITE, endColor = BLACK, direction = GradientDirection.TOP_LEFT_TO_BOTTOM_RIGHT) => {
    if (startColor instanceof Array) startColor = getRGBAColor(...startColor).getLong()
    if (endColor instanceof Array) endColor = getRGBAColor(...endColor).getLong()
    ZGUIRenderer.drawSimpleGradient(drawContext, x, y, width, height, startColor, endColor, direction)
}
export const drawGradient = (drawContext, x, y, width, height, topLeftColor = WHITE, topRightColor = WHITE, bottomLeftColor = BLACK, bottomRightColor = BLACK, direction = GradientDirection.TOP_LEFT_TO_BOTTOM_RIGHT) => {
    if (topLeftColor instanceof Array) topLeftColor = getRGBAColor(...topLeftColor).getLong()
    if (topRightColor instanceof Array) topRightColor = getRGBAColor(...topRightColor).getLong()
    if (bottomLeftColor instanceof Array) bottomLeftColor = getRGBAColor(...bottomLeftColor).getLong()
    if (bottomRightColor instanceof Array) bottomRightColor = getRGBAColor(...bottomRightColor).getLong()
    ZGUIRenderer.drawGradient(drawContext, x, y, width, height, topLeftColor, topRightColor, bottomLeftColor, bottomRightColor, direction)
}
export const drawSimpleCircleRGBA = (drawContext, x, y, radius = 1, r = 255, g = 255, b = 255, a = 255, edges = 32) => {
    ZGUIRenderer.drawSimpleCircleRGBA(drawContext, x, y, radius, r, g, b, a, edges)
}
export const drawSimpleCircle = (drawContext, x, y, radius = 1, color = WHITE, edges = 32) => {
    if (color instanceof Array) color = getRGBAColor(...color).getLong()
    ZGUIRenderer.drawSimpleCircle(drawContext, x, y, radius, color, edges)
}
export const drawCircleRGBA = (drawContext, x, y, xScale = 1, yScale = 1, r = 255, g = 255, b = 255, a = 255, edges = 32, rotationDegrees = 0, xRotationOffset = 0, yRotationOffset = 0) => {
    ZGUIRenderer.drawCircleRGBA(drawContext, x, y, xScale, yScale, r, g, b, a, edges, rotationDegrees, xRotationOffset, yRotationOffset)
}
export const drawCircle = (drawContext, x, y, xScale = 1, yScale = 1, color = WHITE, edges = 32, rotationDegrees = 0, xRotationOffset = 0, yRotationOffset = 0) => {
    if (color instanceof Array) color = getRGBAColor(...color).getLong()
    ZGUIRenderer.drawCircle(drawContext, x, y, xScale, yScale, color, edges, rotationDegrees, xRotationOffset, yRotationOffset)
}
export const drawImageRGBA = (drawContext, image, x, y, width = null, height = null, r = 255, g = 255, b = 255, a = 255) => {
    if (image == null) return
    ZGUIRenderer.drawImageRGBA(drawContext, image, x, y, width, height, r, g, b, a)
}
export const drawImage = (drawContext, image, x, y, width = null, height = null, color = WHITE) => {
    if (image == null) return
    if (color instanceof Array) color = getRGBAColor(...color).getLong()
    ZGUIRenderer.drawImage(drawContext, image, x, y, width, height, color)
}
export const loadImageFromFile = (filePath) => {
    return ZImage.fromFile(filePath)
}
export const loadZImage = (image) => {
    return new ZImage(image.image)
}
