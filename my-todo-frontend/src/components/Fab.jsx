import './Fab.css'
export default function Fab({ onClick, title = 'Add' }) {
  return (
    <button 
      onClick={onClick}
      title={title}
      className='Fab-button'
      
    >
      +
    </button>
  );
}