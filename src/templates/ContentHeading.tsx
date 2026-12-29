type ContentHeadingProps = {
  title: string;
  badge?: string;
};

const ContentHeading = ({ title, badge }: ContentHeadingProps) => (
  <header className="pet-page-heading">
    <div className="pet-container">
      <h1>{title}</h1>
      {badge && (
        <p className="pet-date-badge">
          <span className="pet-date-badge-dot" aria-hidden="true" />
          {badge}
        </p>
      )}
    </div>
  </header>
);

export { ContentHeading };
