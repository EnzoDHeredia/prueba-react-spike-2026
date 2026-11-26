// NOTA: Aplicación de ejemplo descartable (Spike) para validar despliegue automático con AWS CodePipeline.
import { useState } from 'react'

function App() {
  const [clicks, setClicks] = useState(0)
  const currentOrigin =
    typeof window !== 'undefined' ? window.location.origin : 'desconocido'

  return (
    <main className="card">
      <div className="badges">
        <span className="badge">v2.0 · CodePipeline + GitHub</span>
        <span className="badge">React 19 + Vite</span>
        <span className="badge">S3 Versionado + CloudFront</span>
      </div>

      <h1>¡Desplegado automáticamente desde GitHub con nueva actualizacion!</h1>

      <p>
        AWS CodePipeline detectó el <code>git push</code>, compiló el proyecto
        con CodeBuild y actualizó el bucket S3 detrás de CloudFront.
      </p>

      <div className="origin-box">
        <span>Origen detectado en tu navegador:</span>
        <code>{currentOrigin}</code>
      </div>

      <button
        type="button"
        className="counter-btn"
        onClick={() => setClicks((prev) => prev + 1)}
      >
        Probar estado de React: {clicks} {clicks === 1 ? 'clic' : 'clics'}
      </button>
    </main>
  )
}

export default App
