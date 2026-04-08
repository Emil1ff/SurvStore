function SectionHeader({ title, linkLabel = 'Bütün kateqoriyalara bax', children }) {
  return (
    <div className="section-header d-flex flex-wrap justify-content-between mb-5">
      <h2 className="section-title">{title}</h2>
      <div className="d-flex align-items-center">
        <a href="#" className="btn-link text-decoration-none">
          {linkLabel} →
        </a>
        {children}
      </div>
    </div>
  )
}

export default SectionHeader
