import React from 'react';
const Category = ({title, onCategoryClick}) => {
return(<li className='list-group-item' key={title} onClick={()=>onCategoryClick(title)} style={{cursor: "pointer"}}>{title.split(" ").map(word => 
    word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
).join(" ")}</li>)
};
export default Category;