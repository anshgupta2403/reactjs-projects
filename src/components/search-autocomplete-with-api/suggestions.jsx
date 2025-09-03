export default function Suggestions({data, handleclick}){
    return <ul>
        {
            data && data.length ? 
            data.map((item,index) => <li onClick={handleclick} key={index}>{item}</li>)
            : null
        }
    </ul>
}