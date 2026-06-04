const Loader = ({ text }) => {

  return (

    <div className="loader-box">

      <div className="loader"></div>

      <p className="loader-text">
        {text}
      </p>

    </div>
  );
};

export default Loader;