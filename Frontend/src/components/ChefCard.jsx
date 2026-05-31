const ChefCard = ({
  chef
}) => {

  return (
    <div className="bg-white rounded-xl shadow p-5">

      <h2 className="font-bold text-xl">
        {chef.name}
      </h2>

      <p>{chef.skills}</p>

      <p>
        Experience:
        {chef.experience} years
      </p>

      <p>
        ₹{chef.price}/day
      </p>

      <p>
        {chef.location}
      </p>

      <button
        className="mt-4 bg-amber-500 text-white px-4 py-2 rounded"
      >
        Request Chef
      </button>

    </div>
  );
};

export default ChefCard;