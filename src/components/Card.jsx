function Card({title, color}) { // title , color props hai
  return (
    <div className="border-2 border-white p-5 ">
      <div className="flex items-center justify-center "
        style={{
          backgroundColor: color, // joh color milega wahi display hoga
          height: "150px",
        }}
      >
        <h3 className=" text-white">600 × 600</h3>
      </div>

      <h2 className="text-white mt-5 text-center">{title}</h2> 
      {/* API se aaya hua title display hoga */}
    </div>
  );
}

export default Card;