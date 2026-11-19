import GenerateScheduleForm from '../GenerateScheduleForm';

export default function GenerateScheduleFormExample() {
  return (
    <div className="p-6 max-w-md">
      <GenerateScheduleForm
        onGenerate={(params) => console.log('Schedule params:', params)}
      />
    </div>
  );
}
