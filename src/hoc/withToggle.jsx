const withToggle = (Wrapped) => (props) => {
    return <Wrapped {...props} />;
  };

export default withToggle;
