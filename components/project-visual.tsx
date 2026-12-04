import type { Project } from '@/lib/portfolio';

export function ProjectVisual({
  project,
  priority = false,
}: {
  project: Project;
  priority?: boolean;
}) {
  return (
    <div className={`project-visual ${project.theme}`}>
      <div className="visual-grid" aria-hidden="true" />
      <span className="visual-label">
        {project.theme === 'fashion'
          ? 'PERSONAL STYLE / REIMAGINED'
          : project.theme === 'gold'
            ? 'GOLD TRADING / CONNECTED'
            : project.theme === 'property'
              ? 'PROPERTY DISCOVERY / EXPANDED'
              : 'HEALTHCARE / CONNECTED'}
      </span>
      <img
        className="visual-icon"
        src={`/figma/img${project.icon}OfficialAppIcon.png`}
        width="96"
        height="96"
        alt={`${project.name} app icon`}
        loading={priority ? 'eager' : 'lazy'}
      />
      {project.gallery ? (
        <div className="screen-composition">
          {project.gallery.map((screen, index) => (
            <img
              key={screen}
              src={`/apps/${screen}`}
              width="260"
              height="560"
              alt={`${project.name} ${index === 0 ? 'introduction' : index === 1 ? 'app' : 'product'} screenshot`}
              loading={priority ? 'eager' : 'lazy'}
            />
          ))}
        </div>
      ) : (
        <div className="type-composition" aria-hidden="true">
          {project.theme === 'fashion' ? (
            <>
              <span>WEAR YOUR</span>
              <strong>POSSIBILITIES.</strong>
              <div className="orbit-ring" />
              <b>FF</b>
            </>
          ) : (
            <>
              <span>THE MARKET.</span>
              <strong>IN YOUR HANDS.</strong>
              <div className="market-line">
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>
            </>
          )}
        </div>
      )}
      <span className="visual-caption">
        {project.theme === 'fashion'
          ? 'AI STYLIST · DIGITAL WARDROBE · VIRTUAL TRY-ON'
          : project.theme === 'gold'
            ? 'LIVE PRICES · MARKET WATCH · TRADING'
            : 'EXISTING PRODUCT SCREENS'}
      </span>
    </div>
  );
}
