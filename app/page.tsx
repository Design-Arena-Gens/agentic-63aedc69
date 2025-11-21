'use client'

import { useState } from 'react'
import Image from 'next/image'

export default function Home() {
  const [prompt, setPrompt] = useState('')
  const [aspectRatio, setAspectRatio] = useState('1:1')
  const [loading, setLoading] = useState(false)
  const [imageUrl, setImageUrl] = useState('')
  const [error, setError] = useState('')

  const aspectRatios = [
    { value: '1:1', label: '1:1 (Square)', width: 1024, height: 1024 },
    { value: '16:9', label: '16:9 (Landscape)', width: 1920, height: 1080 },
    { value: '9:16', label: '9:16 (Portrait)', width: 1080, height: 1920 },
    { value: '4:3', label: '4:3 (Classic)', width: 1600, height: 1200 },
    { value: '3:2', label: '3:2 (Photo)', width: 1920, height: 1280 },
    { value: '21:9', label: '21:9 (Ultrawide)', width: 2560, height: 1097 },
  ]

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError('Please enter a prompt')
      return
    }

    setLoading(true)
    setError('')
    setImageUrl('')

    try {
      const selectedRatio = aspectRatios.find(r => r.value === aspectRatio)

      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt: `4K hyperrealistic, ultra detailed, photorealistic, ${prompt}`,
          aspectRatio: aspectRatio,
          width: selectedRatio?.width || 1024,
          height: selectedRatio?.height || 1024,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate image')
      }

      setImageUrl(data.imageUrl)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  const handleDownload = () => {
    if (imageUrl) {
      const link = document.createElement('a')
      link.href = imageUrl
      link.download = `ai-generated-${Date.now()}.png`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    }
  }

  return (
    <main style={styles.main}>
      <div style={styles.container}>
        <h1 style={styles.title}>4K Hyperrealistic AI Image Generator</h1>
        <p style={styles.subtitle}>Create stunning hyperrealistic images with custom aspect ratios</p>

        <div style={styles.form}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Image Description</label>
            <textarea
              style={styles.textarea}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe the image you want to generate..."
              rows={4}
              disabled={loading}
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Aspect Ratio</label>
            <select
              style={styles.select}
              value={aspectRatio}
              onChange={(e) => setAspectRatio(e.target.value)}
              disabled={loading}
            >
              {aspectRatios.map(ratio => (
                <option key={ratio.value} value={ratio.value}>
                  {ratio.label} ({ratio.width}×{ratio.height})
                </option>
              ))}
            </select>
          </div>

          <button
            style={{
              ...styles.button,
              ...(loading ? styles.buttonDisabled : {}),
            }}
            onClick={handleGenerate}
            disabled={loading}
          >
            {loading ? 'Generating...' : 'Generate Image'}
          </button>

          {error && (
            <div style={styles.error}>
              {error}
            </div>
          )}
        </div>

        {imageUrl && (
          <div style={styles.resultContainer}>
            <div style={styles.imageWrapper}>
              <img
                src={imageUrl}
                alt="Generated image"
                style={styles.image}
              />
            </div>
            <button style={styles.downloadButton} onClick={handleDownload}>
              Download Image
            </button>
          </div>
        )}
      </div>
    </main>
  )
}

const styles: { [key: string]: React.CSSProperties } = {
  main: {
    minHeight: '100vh',
    padding: '2rem',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    maxWidth: '900px',
    width: '100%',
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    textAlign: 'center',
    color: 'white',
    marginBottom: '0.5rem',
  },
  subtitle: {
    fontSize: '1.1rem',
    textAlign: 'center',
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: '2rem',
  },
  form: {
    background: 'white',
    borderRadius: '12px',
    padding: '2rem',
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
  },
  inputGroup: {
    marginBottom: '1.5rem',
  },
  label: {
    display: 'block',
    marginBottom: '0.5rem',
    fontWeight: '600',
    color: '#333',
    fontSize: '0.95rem',
  },
  textarea: {
    width: '100%',
    padding: '0.75rem',
    fontSize: '1rem',
    border: '2px solid #e0e0e0',
    borderRadius: '8px',
    fontFamily: 'inherit',
    resize: 'vertical',
    outline: 'none',
    transition: 'border-color 0.2s',
  },
  select: {
    width: '100%',
    padding: '0.75rem',
    fontSize: '1rem',
    border: '2px solid #e0e0e0',
    borderRadius: '8px',
    outline: 'none',
    cursor: 'pointer',
    backgroundColor: 'white',
  },
  button: {
    width: '100%',
    padding: '1rem',
    fontSize: '1.1rem',
    fontWeight: '600',
    color: 'white',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'transform 0.2s, box-shadow 0.2s',
  },
  buttonDisabled: {
    opacity: 0.6,
    cursor: 'not-allowed',
  },
  error: {
    marginTop: '1rem',
    padding: '1rem',
    backgroundColor: '#fee',
    color: '#c33',
    borderRadius: '8px',
    textAlign: 'center',
  },
  resultContainer: {
    marginTop: '2rem',
    background: 'white',
    borderRadius: '12px',
    padding: '2rem',
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
  },
  imageWrapper: {
    width: '100%',
    borderRadius: '8px',
    overflow: 'hidden',
    marginBottom: '1rem',
  },
  image: {
    width: '100%',
    height: 'auto',
    display: 'block',
  },
  downloadButton: {
    width: '100%',
    padding: '1rem',
    fontSize: '1rem',
    fontWeight: '600',
    color: 'white',
    background: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
  },
}
