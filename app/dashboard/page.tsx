'use client';

// import { CheckCircle } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
  const router = useRouter();

  return (
      <div
        style={{
          background: "white",
          borderRadius: "16px",
          padding: "40px",
          width: "100%",
          textAlign: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "end",
            gap: "1rem",
            alignItems: "center",
            marginBottom: "24px",
          }}
        >
          <h2 style={{ fontSize: "18px", fontWeight: "600", color: "#333" }}>
            Aman Jain
          </h2>
          <button
            onClick={() => router.push("/login")}
            style={{
              padding: "12px 32px",
              fontSize: "16px",
              fontWeight: "600",
              color: "#667eea",
              background: "white",
              border: "2px solid #667eea",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Logout
          </button>
        </div>
 
        <div
          style={{
            width: "80px",
            height: "80px",
            borderRadius: "50%",
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 24px",
          }}
        >
          {/* <CheckCircle size={40} color="white" /> */}
        </div>
 
        <h1
          style={{ fontSize: "32px", fontWeight: "700", marginBottom: "8px" }}
        >
          Welcome to EUMATISE!
        </h1>
        <p style={{ fontSize: "16px", color: "#718096", marginBottom: "24px" }}>
          You have successfully logged in
        </p>
 
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "20px",
            marginTop: "20px",
          }}
        >
          <div
            style={{
              background: "#f7fafc",
              borderRadius: "8px",
              padding: "20px",
              textAlign: "center",
              boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
            }}
          >
            <h3
              style={{
                fontSize: "18px",
                fontWeight: "600",
                marginBottom: "10px",
              }}
            >
              Typography
            </h3>
            <p style={{ fontSize: "14px", color: "#718096" }}>
              Content Typography
            </p>
          </div>
 
          <div
            style={{
              background: "#f7fafc",
              borderRadius: "8px",
              padding: "20px",
              textAlign: "center",
              boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
            }}
          >
            <h3
              style={{
                fontSize: "18px",
                fontWeight: "600",
                marginBottom: "10px",
              }}
            >
              Summary
            </h3>
            <p style={{ fontSize: "14px", color: "#718096" }}>
              Content for Summary
            </p>
          </div>
 
          <div
            style={{
              background: "#f7fafc",
              borderRadius: "8px",
              padding: "20px",
              textAlign: "center",
              boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
            }}
          >
            <h3
              style={{
                fontSize: "18px",
                fontWeight: "600",
                marginBottom: "10px",
              }}
            >
              Records
            </h3>
            <p style={{ fontSize: "14px", color: "#718096" }}>
              Content for Records
            </p>
          </div>
 
          <div
            style={{
              background: "#f7fafc",
              borderRadius: "8px",
              padding: "20px",
              textAlign: "center",
              boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
            }}
          >
            <h3
              style={{
                fontSize: "18px",
                fontWeight: "600",
                marginBottom: "10px",
              }}
            >
              History
            </h3>
            <p style={{ fontSize: "14px", color: "#718096" }}>
              Content for History
            </p>
          </div>
        </div>
      </div>
 
 
  );
}