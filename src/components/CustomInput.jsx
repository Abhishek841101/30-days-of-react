import React from "react";

const CustomInput = React.forwardRef(({ error, ...props }, ref) => {
  return (
    <div style={{ marginBottom: "15px" }}>
      <input
        ref={ref}
        {...props}
        style={{
          padding: "10px",
          width: "250px",
          border: error ? "2px solid red" : "1px solid gray",
          borderRadius: "5px"
        }}
      />
      {error && (
        <p style={{ color: "red", margin: "5px 0" }}>
          {error}
        </p>
      )}
    </div>
  );
});

export default CustomInput;