function Detail({ detail }) {

    return (
        <ul>
            {detail.map(line => <li key={line}>{line}</li>)}
        </ul>
    )

}
export default Detail