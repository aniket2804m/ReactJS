function handleFormSubmit(event) {
    event.preventDefault();
    console.log("From was submited");

function Form() {
        return (
            <form onSubmit={handleFormSubmit}>
                Submit</form>
        );
    }
}

export default Form;