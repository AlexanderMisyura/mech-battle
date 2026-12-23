type AlertMessageProps = {
  messageMain: string;
  messageSecondary?: string;
};

export function AlertMessage({
  messageMain,
  messageSecondary,
}: AlertMessageProps) {
  return (
    <div className="eu-alert" data-variant="emergency" role="alert">
      <div className="eu-alert-hazard" aria-hidden />
      <div className="eu-alert-body">
        <div className="eu-alert-head">
          <span className="eu-alert-title">{messageMain}</span>
        </div>
        {messageSecondary && (
          <p className="eu-alert-desc text-left">{messageSecondary}</p>
        )}
      </div>
    </div>
  );
}
