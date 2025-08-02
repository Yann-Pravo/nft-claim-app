interface Attribute {
  trait_type: string;
  value: string;
}

interface AttributeListProps {
  attributes: Attribute[];
}

export function AttributeList({ attributes }: AttributeListProps) {
  if (!attributes || attributes.length === 0) {
    return null;
  }

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {attributes.map((attribute, index) => (
          <div 
            key={index}
            className="p-4 border border-neutral-200"
          >
            <div className="text-xs text-secondary uppercase">
              {attribute.trait_type}
            </div>
            <div className="text-sm mt-1">
              {attribute.value}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}