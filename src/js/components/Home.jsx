

//create your first component
const Home = (props) => {
	return (
		<div className="container text-center bg-dark col-5 mt-5 rounded-3 "  >
			<div className="row justify-content-center " >

				<div className="col-auto m-3 pt-4  text-light bg-white bg-opacity-10 rounded-2 border-start border-end border-3 border-white border-opacity-10"
					style={{ height: "90px", width: "65px", fontSize: "10px" }}>
					<p> {props.digitWatch}</p>
				</div>
				<div className="col-auto m-3 text-light bg-white bg-opacity-10 rounded-2 border-start border-end border-3 border-white border-opacity-10"
					style={{ height: "90px", width: "60px", fontSize: "50px" }}>
					<p> {props.digitSix}</p>
				</div>
				<div className="col-auto m-3 text-light bg-white bg-opacity-10 rounded-2 border-start border-end border-3 border-white border-opacity-10"
					style={{ height: "90px", width: "60px", fontSize: "50px" }}>
					<p> {props.digitFive}</p>
				</div>
				<div className="col-auto m-3 text-light bg-white bg-opacity-10 rounded-2 border-start border-end border-3 border-white border-opacity-10"
					style={{ height: "90px", width: "60px", fontSize: "50px" }}>
					<p> {props.digitFour}</p>
				</div>
				<div className="col-auto m-3 text-light bg-white bg-opacity-10 rounded-2 border-start border-end border-3 border-white border-opacity-10"
					style={{ height: "90px", width: "60px", fontSize: "50px" }}>
					<p> {props.digitThree}</p>
				</div>
				<div className="col-auto m-3 text-light bg-white bg-opacity-10 rounded-2 border-start border-end border-3 border-white border-opacity-10"
					style={{ height: "90px", width: "60px", fontSize: "50px" }}>
					<p> {props.digitTwo}</p>
				</div>
				<div className="col-auto m-3 text-light bg-white bg-opacity-10 rounded-2 border-start border-end border-3 border-white border-opacity-10"
					style={{ height: "90px", width: "60px", fontSize: "50px" }}>
					<p> {props.digitOne}</p>
				</div>




			</div>
		</div>


	)
};

export default Home;
