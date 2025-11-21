import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { prompt, aspectRatio, width, height } = body

    if (!prompt) {
      return NextResponse.json(
        { error: 'Prompt is required' },
        { status: 400 }
      )
    }

    // Using Pollinations.ai API - free, no API key required
    // This service generates high-quality AI images
    const pollinationsUrl = new URL('https://image.pollinations.ai/prompt/' + encodeURIComponent(prompt))
    pollinationsUrl.searchParams.set('width', width.toString())
    pollinationsUrl.searchParams.set('height', height.toString())
    pollinationsUrl.searchParams.set('model', 'flux')
    pollinationsUrl.searchParams.set('enhance', 'true')
    pollinationsUrl.searchParams.set('nologo', 'true')

    // Return the image URL directly
    return NextResponse.json({
      imageUrl: pollinationsUrl.toString(),
      aspectRatio,
      width,
      height,
    })

  } catch (error) {
    console.error('Error generating image:', error)
    return NextResponse.json(
      { error: 'Failed to generate image' },
      { status: 500 }
    )
  }
}
