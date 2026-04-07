const CVPreview = ({ data }) = {
   Styles extraits de ton modèle HTML
  const styles = {
    container {
      width '210mm',
      minHeight '297mm',
      background '#fff',
      display 'grid',
      gridTemplateColumns '75mm 135mm',
      boxShadow '0 4px 15px rgba(0,0,0,0.1)',
      margin '20px auto',
      color '#334155',
      textAlign 'left'
    },
    leftSide {
      background '#0f172a',
      color '#fff',
      padding '30px 20px',
    },
    rightSide {
      padding '35px 30px',
      background '#fff',
    },
    accentText {
      color '#ff6b35',
      textTransform 'uppercase',
      fontWeight '600',
      fontSize '0.85rem',
      borderBottom '1px solid rgba(255,255,255,0.15)',
      marginBottom '10px',
      paddingBottom '4px'
    },
    name {
      fontSize '1.5rem',
      textTransform 'uppercase',
      textAlign 'center',
      marginBottom '5px'
    },
    jobTitle {
      fontSize '1.8rem',
      fontWeight '700',
      color '#0f172a',
      textTransform 'uppercase',
      borderBottom '2px solid #ff6b35',
      paddingBottom '8px',
      marginBottom '20px'
    },
    sectionTitle {
      textTransform 'uppercase',
      color '#0f172a',
      fontSize '1.1rem',
      fontWeight '700',
      display 'flex',
      alignItems 'center',
      gap '8px',
      marginTop '20px',
      marginBottom '15px'
    }
  };

  return (
    div style={styles.container} id=cv-download
      { Sidebar }
      div style={styles.leftSide}
        div style={{ textAlign 'center', marginBottom '30px' }}
          h2 style={styles.name}{data.nom  'NOM COMPLET'}h2
          span style={{ color '#ff6b35' }}Candidatspan
        div

        div style={{ marginBottom '25px' }}
          div style={styles.accentText}Coordonnéesdiv
          ul style={{ listStyle 'none', fontSize '0.75rem', lineHeight '1.8' }}
            li📍 {data.localisation  'Adresse non renseignée'}li
          ul
        div

        div
          div style={styles.accentText}Loisirsdiv
          p style={{ fontSize '0.75rem', opacity '0.9' }}{data.loisirs}p
        div
      div

      { Contenu Principal }
      div style={styles.rightSide}
        h1 style={styles.jobTitle}Profil Professionnelh1
        
        section
          h2 style={styles.sectionTitle}
            span style={{ width '4px', height '16px', background '#ff6b35', display 'inline-block' }}span
            Expériences
          h2
          div style={{ fontSize '0.85rem', whiteSpace 'pre-wrap' }}
            {data.experience}
          div
        section

        section
          h2 style={styles.sectionTitle}
            span style={{ width '4px', height '16px', background '#ff6b35', display 'inline-block' }}span
            Éducation
          h2
          div style={{ fontSize '0.85rem', whiteSpace 'pre-wrap' }}
            {data.education}
          div
        section

        section
          h2 style={styles.sectionTitle}
            span style={{ width '4px', height '16px', background '#ff6b35', display 'inline-block' }}span
            Compétences
          h2
          div style={{ display 'flex', flexWrap 'wrap', gap '8px' }}
            {data.competences.split(',').map((skill, i) = (
              span key={i} style={{ background '#f8fafc', padding '4px 8px', borderRadius '4px', fontSize '0.75rem', border '1px solid #e2e8f0' }}
                {skill.trim()}
              span
            ))}
          div
        section
      div
    div
  );
};