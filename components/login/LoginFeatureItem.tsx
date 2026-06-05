type LoginFeatureItemProps = {
  icon: string;
  title: string;
  description: string;
};

export default function LoginFeatureItem({
  icon,
  title,
  description,
}: LoginFeatureItemProps) {
  return (
    <div className="login-feature-item">
      <div className="login-feature-icon">{icon}</div>

      <div>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
}