import { useEffect, useRef, useState } from "react";

import { auth, db } from "./firebase";

import {
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
} from "firebase/auth";

import {
  addDoc,
  collection,
  onSnapshot,
  orderBy,
  query,
} from "firebase/firestore";

function App() {

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const bottomRef = useRef(null);

  // LOGIN
  const login = async () => {

    const provider = new GoogleAuthProvider();

    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.log(error);
    }
  };

  // LOGOUT
  const logout = async () => {
    await signOut(auth);
  };

  // FETCH REAL-TIME MESSAGES
  useEffect(() => {

    const q = query(
      collection(db, "messages"),
      orderBy("createdAt")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {

      setMessages(
        snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }))
      );
    });

    return unsubscribe;

  }, []);

  // AUTO SCROLL
  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  // SEND MESSAGE
  const sendMessage = async () => {

    if (!message.trim()) return;

    await addDoc(collection(db, "messages"), {
      text: message,
      name: auth.currentUser.displayName,
      photo: auth.currentUser.photoURL,
      uid: auth.currentUser.uid,
      createdAt: Date.now(),
    });

    setMessage("");
  };

  return (

    <div
      style={{
        background: "linear-gradient(to right, #141e30, #243b55)",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
        fontFamily: "Arial",
      }}
    >

      <div
        style={{
          width: "100%",
          maxWidth: "850px",
          height: "90vh",
          background: "#1e293b",
          borderRadius: "20px",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          boxShadow: "0 0 30px rgba(0,0,0,0.4)",
        }}
      >

        {/* HEADER */}

        <div
          style={{
            background: "#0f172a",
            padding: "20px",
            color: "white",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
            }}
          >

            <div
              style={{
                width: "50px",
                height: "50px",
                borderRadius: "14px",
                background:
                  "linear-gradient(135deg, #3b82f6, #8b5cf6)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                fontSize: "24px",
                boxShadow:
                  "0 4px 15px rgba(59,130,246,0.4)",
              }}
            >
              💬
            </div>

            <div>

              <h1
                style={{
                  margin: 0,
                  fontSize: "34px",
                  fontWeight: "800",
                  background:
                    "linear-gradient(to right, #60a5fa, #a78bfa)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  letterSpacing: "1px",
                }}
              >
                SyncChat
              </h1>

              <small
                style={{
                  color: "#94a3b8",
                  fontSize: "13px",
                }}
              >
                Real-time cloud messaging
              </small>

            </div>

          </div>

          {auth.currentUser && (

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "15px",
              }}
            >

              <div
                style={{
                  textAlign: "right",
                }}
              >
                <div
                  style={{
                    fontSize: "14px",
                    color: "#cbd5e1",
                  }}
                >
                  Logged in as
                </div>

                <div
                  style={{
                    fontWeight: "bold",
                  }}
                >
                  {auth.currentUser.displayName}
                </div>
              </div>

              <button
                onClick={logout}
                style={{
                  background: "#ef4444",
                  color: "white",
                  border: "none",
                  padding: "10px 18px",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                Logout
              </button>

            </div>

          )}

        </div>

        {/* LOGIN SCREEN */}

        {!auth.currentUser ? (

          <div
            style={{
              flex: 1,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >

            <button
              onClick={login}
              style={{
                background:
                  "linear-gradient(135deg,#2563eb,#7c3aed)",
                color: "white",
                border: "none",
                padding: "15px 30px",
                borderRadius: "12px",
                fontSize: "16px",
                cursor: "pointer",
                fontWeight: "bold",
                boxShadow:
                  "0 4px 20px rgba(37,99,235,0.4)",
              }}
            >
              Sign in with Google
            </button>

          </div>

        ) : (

          <>
            {/* CHAT AREA */}

            <div
              style={{
                flex: 1,
                overflowY: "auto",
                padding: "20px",
                background: "#0f172a",
              }}
            >

              {messages.map((msg) => {

                const isOwnMessage =
                  msg.uid === auth.currentUser.uid;

                return (

                  <div
                    key={msg.id}
                    style={{
                      display: "flex",
                      justifyContent: isOwnMessage
                        ? "flex-end"
                        : "flex-start",
                      marginBottom: "18px",
                    }}
                  >

                    <div
                      style={{
                        display: "flex",
                        flexDirection: isOwnMessage
                          ? "row-reverse"
                          : "row",
                        alignItems: "flex-end",
                        gap: "10px",
                        maxWidth: "75%",
                      }}
                    >

                      {/* USER AVATAR */}

                      <div
                        style={{
                          position: "relative",
                        }}
                      >

                        {msg.photo ? (

                          <img
                            src={msg.photo}
                            alt=""
                            style={{
                              width: "42px",
                              height: "42px",
                              borderRadius: "50%",
                              objectFit: "cover",
                              border:
                                "2px solid #60a5fa",
                              boxShadow:
                                "0 0 12px rgba(96,165,250,0.5)",
                            }}
                          />

                        ) : (

                          <div
                            style={{
                              width: "42px",
                              height: "42px",
                              borderRadius: "50%",
                              background:
                                "linear-gradient(135deg,#3b82f6,#8b5cf6)",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              fontSize: "20px",
                            }}
                          >
                            😎
                          </div>

                        )}

                        {/* ONLINE DOT */}

                        <div
                          style={{
                            position: "absolute",
                            bottom: "0",
                            right: "0",
                            width: "12px",
                            height: "12px",
                            background: "#22c55e",
                            borderRadius: "50%",
                            border:
                              "2px solid #0f172a",
                          }}
                        />

                      </div>

                      {/* MESSAGE BUBBLE */}

                      <div
                        style={{
                          background: isOwnMessage
                            ? "linear-gradient(135deg,#2563eb,#7c3aed)"
                            : "#334155",
                          color: "white",
                          padding: "12px 16px",
                          borderRadius: "18px",
                          boxShadow:
                            "0 4px 12px rgba(0,0,0,0.25)",
                        }}
                      >

                        <div
                          style={{
                            fontSize: "13px",
                            fontWeight: "bold",
                            marginBottom: "6px",
                            color: "#bfdbfe",
                          }}
                        >
                          {msg.name}
                        </div>

                        <div
                          style={{
                            fontSize: "15px",
                            lineHeight: "1.4",
                          }}
                        >
                          {msg.text}
                        </div>

                      </div>

                    </div>

                  </div>

                );
              })}

              <div ref={bottomRef}></div>

            </div>

            {/* INPUT AREA */}

            <div
              style={{
                display: "flex",
                padding: "20px",
                background: "#1e293b",
                borderTop: "1px solid #334155",
              }}
            >

              <input
                type="text"
                placeholder="Type a message..."
                value={message}
                onChange={(e) =>
                  setMessage(e.target.value)
                }
                style={{
                  flex: 1,
                  padding: "14px",
                  borderRadius: "12px",
                  border: "none",
                  outline: "none",
                  fontSize: "15px",
                  background: "#334155",
                  color: "white",
                }}
              />

              <button
                onClick={sendMessage}
                style={{
                  marginLeft: "10px",
                  background:
                    "linear-gradient(135deg,#2563eb,#7c3aed)",
                  color: "white",
                  border: "none",
                  padding: "14px 22px",
                  borderRadius: "12px",
                  cursor: "pointer",
                  fontSize: "15px",
                  fontWeight: "bold",
                  boxShadow:
                    "0 4px 12px rgba(37,99,235,0.4)",
                }}
              >
                Send
              </button>

            </div>

          </>
        )}

      </div>

    </div>
  );
}

export default App;