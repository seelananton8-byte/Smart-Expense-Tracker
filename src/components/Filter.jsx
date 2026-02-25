function Filter({ setCategoryFilter }) {
  return (
    <select onChange={(e) => setCategoryFilter(e.target.value)}>
      <option>All</option>
      <option>Food</option>
      <option>Travel</option>
      <option>Shopping</option>
      <option>Bills</option>
    </select>
  );
}
export default Filter