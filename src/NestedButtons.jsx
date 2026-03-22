function NestedButtons() {
  
  const handleOuterClick = () => {
    alert("Outer Container Clicked! 🏠");
  };

  const handleInnerClick = (e) => {
    // TThis stops the 'bubble' from reaching the div
    e.stopPropagation(); 
    alert("Inner Button Clicked!");
  };

  return (
    <div 
      onClick={handleOuterClick} 
      style={{ 
        padding: '50px', 
        backgroundColor: '#f0f0f0', 
        border: '2px dashed #666',
        cursor: 'pointer',
        textAlign: 'center'
      }}
    >
      <h3>Outer Container</h3>
      
      <button 
        onClick={handleInnerClick}
        style={{ padding: '10px 20px', cursor: 'pointer' }}
      >
        Inner Button
      </button>
    </div>
  );
}

export default NestedButtons;

//Without that e.stopPropagation() line, clicking the Inner Button would trigger the inner alert,
//  and then immediately trigger the outer alert.