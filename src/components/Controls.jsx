export default function Controls({ checker }) {
  return (
    <>
      <input
        onChange={(e) => checker(e.target.value)}
        placeholder="Enter your password"
      />  
    </>
  );
}
