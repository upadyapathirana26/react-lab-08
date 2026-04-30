function Testimonial() {
  return (
    <div style={{
      border: "1px solid #ddd",
      borderRadius: "8px",
      padding: "1.5rem",
      maxWidth: "400px",
      margin: "1rem auto",
      textAlign: "center",
      boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
    }}>
      <img
        src="https://www.kingrosales.com/wp-content/uploads/2018/05/king-rosales-profile-photo-square.jpg"
        alt="user"
        style={{
          width: "80px",
          height: "80px",
          borderRadius: "50%",
          objectFit: "cover"
        }}
      />
      <p style={{ fontStyle: "italic" }}>"This service is amazing!"</p>
      <h4>- John Doe</h4>
    </div>
  )
}

export default Testimonial