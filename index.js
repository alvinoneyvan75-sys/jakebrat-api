import express from 'express'
import { createCanvas, loadImage } from '@napi-rs/canvas'

const app = express()
const PORT = process.env.PORT || 3000

function wrapText(ctx, text, maxWidth) {
    const words = text.split(' ')
    const lines = []
    let line = ''

    for (const word of words) {
        const testLine = line + word + ' '

        if (
            ctx.measureText(testLine).width > maxWidth &&
            line.length > 0
        ) {
            lines.push(line.trim())
            line = word + ' '
        } else {
            line = testLine
        }
    }

    lines.push(line.trim())

    return lines
}

app.get('/', (req, res) => {
    res.json({
        status: true,
        creator: 'Alvino',
        endpoint: '/maker/jakebrat?text=halo'
    })
})

app.get('/maker/jakebrat', async (req, res) => {
    try {
        const text = req.query.text

        if (!text) {
            return res.status(400).json({
                status: false,
                message: 'Masukkan parameter text'
            })
        }

        const image = await loadImage('./assets/jakebrat.png')

        const canvas = createCanvas(
            image.width,
            image.height
        )

        const ctx = canvas.getContext('2d')

        // gambar template
        ctx.drawImage(image, 0, 0)

        // ==================
        // ATUR SENDIRI
        // ==================

        ctx.save()

        ctx.translate(360, 480)

        ctx.rotate(0.15)

        ctx.fillStyle = '#000'
        ctx.textAlign = 'center'

        // auto kecil
        let fontSize = 50

        if (text.length > 25) fontSize = 45
        if (text.length > 50) fontSize = 35
        if (text.length > 80) fontSize = 28
        if (text.length > 120) fontSize = 22

        ctx.font = `bold ${fontSize}px Arial`

        // auto turun baris
        const lines = wrapText(
            ctx,
            text,
            350 // lebar area teks
        )

        lines.forEach((line, i) => {
            ctx.fillText(
                line,
                0,
                i * (fontSize + 8)
            )
        })

        ctx.restore()

        const buffer = await canvas.encode('png')

        res.setHeader('Content-Type', 'image/png')
        res.send(buffer)

    } catch (err) {
        console.error(err)

        res.status(500).json({
            status: false,
            error: err.message
        })
    }
})

app.listen(PORT, '0.0.0.0', () => {
    console.log(`JakeBrat API running on port ${PORT}`)
})