import { useState, useEffect, useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

import mqtt from 'mqtt';

// 請確認你的 AWS IP 和端口
const MQTT_URL = 'wss://13ade00dc7bb4307abfef72ad0a08755.s1.eu.hivemq.cloud:8884/mqtt';
const TOPIC = 'tnua/microsys/control';


function App() {
  const [count, setCount] = useState(0)
  const mqttClientRef = useRef(null);
  const [rgb, setRgb] = useState('#ffffff');

useEffect(() => {
    const client = mqtt.connect(MQTT_URL, {
      username: 'user2',
      password: 'Password2',
      connectTimeout: 5000,
      rejectUnauthorized: false 
    });

    mqttClientRef.current = client;

    client.on('connect', () => {
      console.log('✅ MQTT Connected');
      client.subscribe(TOPIC);
    });

    client.on('message', (topic, message) => {
      try {
        const msg_obj = JSON.parse(message.toString());
        if (msg_obj.rgb) {
          setRgb(msg_obj.rgb);
          console.log('🎨 收到新顏色:', msg_obj.rgb);
        }
      } catch (e) {
        console.error('❌ 收到非 JSON 格式訊息:', message.toString());
      }
    });

    client.on('error', (err) => console.error('❌ MQTT Error:', err));

    return () => client.end();
  }, []);

  // 處理按鈕點擊發送
  const handlePublish = () => {
    const newCount = count + 1;
    setCount(newCount);
    
    if (mqttClientRef.current?.connected) {
      const payload = {
        ts: Date.now(),
        count: newCount,
        rgb: '#00ff00'
      };
      mqttClientRef.current.publish(TOPIC, JSON.stringify(payload));
    }
  };

  return (
    <>
      <section id="center" style={{background: rgb}}>
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>HELLO WORLD</h1>
          <p>
            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <button
          className="counter"
          onClick={handlePublish}
        >
          Count is {count}
        </button>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
