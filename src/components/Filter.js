const Filter = (props) => {
    return (
      <div>
        find countries: <input value={props.nameFilter} onChange={props.handleFilterChange} />
      </div>
    )
  }
export default Filter;