import ShapeDiagram from '../ShapeDiagram';

export default function ShapeDiagramExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
      <div className="h-64">
        <ShapeDiagram shape="circle" dimensions={{ radius: 50 }} />
      </div>
      <div className="h-64">
        <ShapeDiagram shape="triangle" dimensions={{ base: 80, height: 60 }} />
      </div>
      <div className="h-64">
        <ShapeDiagram shape="rectangle" dimensions={{ base: 90, height: 50 }} />
      </div>
    </div>
  );
}
