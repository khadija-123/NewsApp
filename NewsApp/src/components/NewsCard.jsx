const NewsCard =({ article, onDelete, onUpdate }) =>{
    
    const { title, description, url } = article;

    // Handler for the Delete button, which calls the parent's onDelete function
    const handleDeleteClick = () => { 
        onDelete(url); 
    };

    // Handler for the Update button, which calls the parent's onUpdate function
    const handleUpdateClick = () => { 
        onUpdate(url); 
    };

    return (
        // Apply the aesthetic class for dark mode look
        <div className="news-card">
            <h3>{title}</h3>
            <p>{description}</p>
            
            {/* The style pushes the button bar to the bottom of the grid item */}
            <div style={{ marginTop: 'auto' }}> 
                <button onClick={handleDeleteClick} className="delete-button" style={{ marginRight: '10px' }}>
                    Delete (DELETE)
                </button> 
                <button onClick={handleUpdateClick} className="update-button">
                    Update Title (PUT)
                </button> 
            </div>
        </div>
    );
};

export default NewsCard;