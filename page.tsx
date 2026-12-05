export default function Home() {
  return (
    <main>
      <header style={{borderBottom:'1px solid var(--border)',position:'sticky',top:0,background:'var(--background)',zIndex:10}}>
        <div className="container" style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'16px'}}>
          <strong>Daniel Ezéchiel Hounmenou</strong>
          <nav style={{display:'flex',gap:24,fontSize:14}}>
            <a href="#apropos">À propos</a><a href="#competences">Compétences</a><a href="#formation">Formation</a><a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <section>
        <div className="container">
          <span className="badge">Disponible - Cotonou, Hlacomey, Bénin</span>
          <h1 style={{marginTop:24}}>HOUNMENOU<br/>Daniel Ezéchiel</h1>
          <p style={{fontSize:20}} className="muted">Étudiant en Sociologie-Anthropologie</p>
          <p style={{maxWidth:640}}>Jeune passionné et conciliant, je suis disposé à vous offrir mes services pour une bonne marche de l&apos;institution et apprendre de vous et vous garantis que vous ne serez pas déçu de mes performances.</p>
          <div style={{display:'flex',gap:16,marginTop:24,flexWrap:'wrap'}}>
            <a className="btn" href="#contact">Me contacter</a>
            <a className="btn btn-secondary" href="#formation">Voir ma formation</a>
          </div>
          <div style={{display:'flex',gap:16,marginTop:24,flexWrap:'wrap',fontSize:14}} className="muted">
            <span>📞 +229 01 97 00 95 11</span><span>✉️ danielhounmenou3@gmail.com</span><span>📍 Hlacomey, Cotonou, Bénin</span><span>🎂 Né le 16/03/2007 à Cotonou</span>
          </div>
        </div>
      </section>

      <section id="apropos" style={{borderTop:'1px solid var(--border)'}}>
        <div className="container"><h2>À propos</h2><p className="muted">Profil</p>
        <p style={{maxWidth:720}}>Étudiant en Licence 1 Sociologie-Anthropologie, en cours d&apos;apprentissage de la programmation full-stack. Sens de l&apos;organisation, esprit d&apos;équipe, bonne capacité de rédaction.</p></div>
      </section>

      <section id="competences" style={{borderTop:'1px solid var(--border)'}}>
        <div className="container"><h2>Compétences</h2>
        <div className="grid grid-2">
          <div className="card"><h3>Analyse et recherche sociale</h3><p className="muted">Enquête, analyse, synthèse</p></div>
          <div className="card"><h3>Bonne capacité de rédaction</h3><p className="muted">Rapports, documents, contenus clairs</p></div>
          <div className="card"><h3>Microsoft Word - Maîtrisé</h3><p className="muted">Saisie, mise en forme, documents professionnels</p></div>
          <div className="card"><h3>Excel et PowerPoint - En apprentissage</h3><p className="muted">Tableaux, présentations</p></div>
          <div className="card"><h3>Programmation Full-Stack - En apprentissage</h3><p className="muted">HTML, CSS, JavaScript, Next.js</p></div>
          <div className="card"><h3>Organisation et esprit d&apos;équipe</h3><p className="muted">Travail en groupe, rigueur</p></div>
        </div></div>
      </section>

      <section id="formation" style={{borderTop:'1px solid var(--border)'}}>
        <div className="container"><h2>Formation</h2>
        <div style={{display:'grid',gap:16}}>
          <div className="card"><strong>2025 - 2026 : Licence 1 Sociologie-Anthropologie</strong><p className="muted">En cours</p></div>
          <div className="card"><strong>2025 : BAC A1</strong><p className="muted">Obtenu</p></div>
          <div className="card"><strong>2022 : BEPC</strong><p className="muted">Obtenu</p></div>
          <div className="card"><strong>2018 : CEP</strong><p className="muted">Obtenu</p></div>
        </div>
        <h2 style={{marginTop:48}}>Langues</h2>
        <p>Français : Très bien (lu, écrit, parlé) • Anglais : Lu et écrit, moyen à l&apos;oral • Fon / Goun : Langue Maternelle</p>
        <h2 style={{marginTop:32}}>Centres d&apos;intérêt</h2>
        <p>Lecture • Musique • Gaming • Programmation full-stack</p>
        </div>
      </section>

      <section id="contact" style={{borderTop:'1px solid var(--border)'}}>
        <div className="container"><h2>Contact</h2><p className="muted">Écris-moi, je réponds rapidement.</p>
        <div className="grid grid-2">
          <div><p><strong>Tél :</strong> +229 01 97 00 95 11</p><p><strong>Email :</strong> danielhounmenou3@gmail.com</p><p><strong>Adresse :</strong> Hlacomey, Cotonou, Bénin</p></div>
          <form className="card" onSubmit={(e)=>e.preventDefault()}>
            <div style={{display:'grid',gap:16}}><div><label>Nom</label><input placeholder="Ton nom" required/></div><div><label>Email</label><input type="email" placeholder="ton@email.com" required/></div><div><label>Message</label><textarea rows={4} placeholder="Ton message..." required/></div><button className="btn" type="submit">Envoyer le message</button></div>
          </form>
        </div></div>
      </section>
      <footer style={{borderTop:'1px solid var(--border)',padding:'24px 0'}}><div className="container muted" style={{fontSize:14}}>© 2026 HOUNMENOU Daniel Ezéchiel - Hlacomey, Cotonou, Bénin</div></footer>
    </main>
  );
}
