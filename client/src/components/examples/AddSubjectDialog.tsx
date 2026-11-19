import AddSubjectDialog from '../AddSubjectDialog';

export default function AddSubjectDialogExample() {
  return (
    <div className="p-6">
      <AddSubjectDialog
        onAdd={(subject) => console.log('Subject added:', subject)}
      />
    </div>
  );
}
