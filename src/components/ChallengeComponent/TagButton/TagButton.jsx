import './TagButton.css'

const TagButton = ({title, children}) => {
    return (
        <button className='TagButton'>
            {title}
            {children}
        </button>
    )
}
export default TagButton