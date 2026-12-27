import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@ui-sdk/react/collapsible';

type SignatureProps = {
  title: string;
  buffer: Uint8Array<ArrayBufferLike> | null;
  defaultOpen?: boolean;
};

export function Signature({ title, buffer, defaultOpen }: SignatureProps) {
  return (
    <Collapsible className="w-fit! eu-collapsible place-self-center mb-2" defaultOpen={defaultOpen}>
      <CollapsibleTrigger className="eu-btn">{title}</CollapsibleTrigger>
      <CollapsiblePanel className="eu-coll-panel border-t-0!">
        <div className="text-gray-400 text-balance text-xs font-mono select-text cursor-auto">
          {buffer?.join(', ')}
        </div>
      </CollapsiblePanel>
    </Collapsible>
  );
}
