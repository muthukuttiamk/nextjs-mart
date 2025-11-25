import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'AtoZ Mart - Fresh Groceries Online'
export const size = {
    width: 1200,
    height: 630,
}
export const contentType = 'image/png'

export default async function Image() {
    return new ImageResponse(
        (
            <div
                style={{
                    fontSize: 128,
                    background: 'linear-gradient(to right, #10B981, #F97316)',
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                }}
            >
                <div style={{ fontWeight: 'bold' }}>AtoZ Mart</div>
                <div style={{ fontSize: 48, marginTop: 20 }}>
                    Fresh Groceries & Daily Essentials
                </div>
            </div>
        ),
        {
            ...size,
        }
    )
}
