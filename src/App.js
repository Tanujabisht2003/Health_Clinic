import './App.css';
import '@fontsource/inter';
import '@fontsource-variable/sora';
import '@fontsource/poppins';
import React from 'react';
import Rating from '@mui/material/Rating';
import TextField from '@mui/material/TextField';
import { FaFacebook } from 'react-icons/fa';
import { AiFillTwitterCircle } from 'react-icons/ai';
import { FaTelegram } from 'react-icons/fa6';
import { FaLinkedin } from 'react-icons/fa';
import pic1 from './assets/pic1.png';
import pic2 from './assets/2.png';
import pic3 from './assets/3.png';
import pic4 from './assets/4.png';
import pic5 from './assets/5.png';
import pic6 from './assets/6.png';
import pic7 from './assets/7.png';
import pic8 from './assets/8.png';
import pic9 from './assets/9.png';
import pic10 from './assets/10.png';
import pic11 from './assets/11.png';
import pic12 from './assets/12.png';
import pic13 from './assets/13.png';
import pic14 from './assets/14.png';
import pic15 from './assets/15.png';
import pic16 from './assets/16.png';
import pic17 from './assets/17.png';
import pic18 from './assets/18.png';
import pic19 from './assets/19.jpg';
import pic20 from './assets/20.jpg';
import pic21 from './assets/21.jpg';
import pic22 from './assets/22.jpg';
import pic23 from './assets/23.jpg';
import pic34 from './assets/23.png';
import pic24 from './assets/24.png';
import pic25 from './assets/25.png';
import pic26 from './assets/26.png';
import pic27 from './assets/27.png';
import pic28 from './assets/28.png';
import pic29 from './assets/29.png';
import pic30 from './assets/30.png';
import pic31 from './assets/31.png';
import pic32 from './assets/32.png';
import pic33 from './assets/33.png';


function App() {
  const [value, setValue] = React.useState(5);
  return (
    <div>
      <div
        style={{
          height: '8.8vh',
          boxShadow: '0px 3.6px 4.8px 0px rgba(0, 0, 0, 0.1)',
          display: 'flex',
          paddingLeft: '61px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <img src={pic1} alt='' style={{ height: '78px', width: '100px' }} />
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            paddingTop: '38px',
            paddingLeft: '990px',
            width: '608px',
          }}
        >
          <p
            style={{
              fontFamily: 'Inter',
              fontWeight: '400',
              fontSize: '19.19px',
              lineHeight: '23.99px',
              letterSpacing: '0.6px',
              fontStyle: 'regular',
              color: ' #000000',
            }}
          >
            Home
          </p>
          <p
            style={{
              fontFamily: 'Inter',
              fontWeight: '400',
              fontSize: '19.19px',
              lineHeight: '23.99px',
              letterSpacing: '0.6px',
              fontStyle: 'regular',
              color: ' #000000',
            }}
          >
            Shop
          </p>
          <p
            style={{
              fontFamily: 'Inter',
              fontWeight: '400',
              fontSize: '19.19px',
              lineHeight: '23.99px',
              letterSpacing: '0.6px',
              fontStyle: 'regular',
              color: ' #000000',
            }}
          >
            About Us
          </p>
          <p
            style={{
              fontFamily: 'Inter',
              fontWeight: '400',
              fontSize: '19.19px',
              lineHeight: '23.99px',
              letterSpacing: '0.6px',
              fontStyle: 'regular',
              color: ' #000000',
            }}
          >
            FAQ
          </p>
          <p
            style={{
              fontFamily: 'Inter',
              fontWeight: '400',
              fontSize: '19.19px',
              lineHeight: '23.99px',
              letterSpacing: '0.6px',
              fontStyle: 'regular',
              color: ' #000000',
            }}
          >
            Blog
          </p>
          <p
            style={{
              fontFamily: 'Inter',
              fontWeight: '400',
              fontSize: '19.19px',
              lineHeight: '23.99px',
              letterSpacing: '0.6px',
              fontStyle: 'regular',
              color: ' #000000',
            }}
          >
            Contact Us
          </p>
          <img
            src={pic2}
            alt=''
            style={{ height: '21.59px', width: '20.39px' }}
          />
        </div>
      </div>
      <div
        style={{
          paddingTop: '30px',
          height: '88.6vh',
        }}
      >
        <div
          style={{
            paddingLeft: '3.3%',
            paddingRight: '3%',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <div
            style={{
              display: 'flex',
              height: '603px',
              width: '93vw',
              backgroundColor: '#0309320A',
              flexDirection: 'row',
              // justifyContent:'space-between',
            }}
          >
            <div
              style={{
                height: '401.56px',
                width: '638.2px',
                paddingLeft: '10%',
                paddingTop: '8%',
                paddingRight: '15%',
              }}
            >
              <p
                style={{
                  fontFamily: 'Inter',
                  fontWeight: '700',
                  fontSize: '50.38px',
                  lineHeight: '57.58px',
                  letterSpacing: '1.2px',
                  // fontStyle: 'regular',
                  color: ' #000000',
                  height: '139.13px',
                  width: '638.2px',
                }}
              >
                Health Desk Clinic: All Natural Supplements
              </p>
              <p
                style={{
                  fontFamily: 'Inter',
                  fontWeight: '400',
                  fontSize: '17.51px',
                  lineHeight: '24.51px',
                  letterSpacing: '0.44px',
                  color: ' #000000',
                  height: '147.53px',
                  width: '566.41px',
                }}
              >
                Health Care Desk is the premier choice for those seeking
                wellness through wholesome, superfood-enriched formulas that
                actually work. Our all-natural, organic health supplements are
                designed to give your body what it needs to thrive and optimize
                your health each day!
              </p>
              <button
                style={{
                  height: '80.12px',
                  width: '239.93px',
                  backgroundColor: '#1A69BE',
                  color: '#ffffff',
                  fontFamily: 'Inter',
                  fontWeight: '700',
                  fontSize: '21.59px',
                  lineHeight: '62.38px',
                  letterSpacing: '0.6px',
                  borderRadius: '50px',
                  border: 'none',
                }}
              >
                Shop Now
              </button>
            </div>
            <div style={{ width: '673px', height: '583px' }}>
              <img
                src={pic3}
                alt=''
                style={{ width: '600px', height: '583px' }}
              />
            </div>
          </div>
          <div
            style={{ width: '93vw', display: 'flex', justifyContent: 'center' }}
          >
            <div
              style={{
                height: '162px',
                width: '652px',
                marginTop: '4%',
                // border: '1px solid black',
                color: '#000000',
                fontFamily: 'Inter',
                fontWeight: '700',
                fontSize: '43.19px',
                lineHeight: '53.98px',
                letterSpacing: '0.6px',
                // justifyContent: 'center',
                alignItems: 'center',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <p
                style={{
                  justifyContent: 'center',
                  display: 'flex',
                }}
              >
                Nutrition Solutions
              </p>
              <p>for Your Complete Well-Being</p>
            </div>
          </div>
          <div
            style={{
              width: '93vw',
              height: '266.14px',
              // border: '1px solid black',
              marginTop: '3%',
              justifyContent: 'space-between',
              // gap: '28px',
              marginBottom: '9%',
              display: 'flex',
              // flexDirection:'column',
            }}
          >
            <div
              style={{
                height: '216.38px',
                width: '220.24px',
                borderRadius: '18.66px',
                padding: '24.88px',
                boxShadow: '0px 18.66px 24.88px -2.33px rgba(3, 9, 50, 0.04)',
                backgroundColor: ' #EDF9F6',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ height: '154.18px', width: '219.24px' }}>
                <div style={{ height: '80.65px', width: '219.24px' }}>
                  <div
                    style={{
                      height: '62.2px',
                      width: '62.2px',
                      borderRadius: '50%',
                      backgroundColor: ' rgba(133, 95, 206, 0.1)',
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}
                  >
                    <img
                      src={pic4}
                      alt=''
                      style={{ width: '31.1px', height: '31.1px' }}
                    />
                  </div>
                </div>
                <div
                  style={{
                    height: '73.53px',
                    width: '219.24px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    flexDirection: 'column',
                  }}
                >
                  <p
                    style={{
                      color: '#000000',
                      fontFamily: 'Poppins',
                      fontWeight: '500',
                      fontSize: '18.72px',
                      lineHeight: '16.38px',
                      borderRadius: '50px',
                    }}
                  >
                    Weight Loss
                  </p>
                  <p
                    style={{
                      color: '#6C87AE',
                      fontFamily: 'Sora',
                      fontWeight: '400',
                      fontSize: '10.92px',
                      lineHeight: '15.6px',
                    }}
                  >
                    Shop trusted weight loss products that help boost metabolism
                    and support your journey to a healthier you
                  </p>
                </div>
              </div>
              <div>
                <button
                  style={{
                    height: '43.54px',
                    width: '219.24px',
                    backgroundColor: '#1A69BE',
                    color: '#ffffff',
                    fontFamily: 'Sora',
                    fontWeight: '600',
                    fontSize: '13.99px',
                    background:
                      'linear-gradient(96.14deg, #3A8EF6 -10.84%, #6F3AFA 196.74%)',
                    boxShadow: '0px 6.22px 17.88px 0px #4184F73D',
                    borderRadius: '77.75px',
                    border: 'none',
                  }}
                >
                  Buy Now
                </button>
              </div>
            </div>
            <div
              style={{
                height: '216.38px',
                width: '220.24px',
                borderRadius: '18.66px',
                padding: '24.88px',
                boxShadow: '0px 18.66px 24.88px -2.33px rgba(3, 9, 50, 0.04)',
                backgroundColor: ' #EDF9F6',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ height: '154.18px', width: '219.24px' }}>
                <div style={{ height: '80.65px', width: '219.24px' }}>
                  <div
                    style={{
                      height: '62.2px',
                      width: '62.2px',
                      borderRadius: '50%',
                      backgroundColor: ' rgba(151, 71, 255, 0.1)',
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}
                  >
                    <img
                      src={pic5}
                      alt=''
                      style={{ width: '31.1px', height: '31.1px' }}
                    />
                  </div>
                </div>
                <div
                  style={{
                    height: '73.53px',
                    width: '219.24px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    flexDirection: 'column',
                  }}
                >
                  <p
                    style={{
                      color: '#000000',
                      fontFamily: 'Poppins',
                      fontWeight: '500',
                      fontSize: '18.72px',
                      lineHeight: '16.38px',
                      borderRadius: '50px',
                    }}
                  >
                    Nerve Pain
                  </p>
                  <p
                    style={{
                      color: '#6C87AE',
                      fontFamily: 'Sora',
                      fontWeight: '400',
                      fontSize: '10.92px',
                      lineHeight: '15.6px',
                    }}
                  >
                    Find relief with nerve pain products formulated to soothe
                    discomfort and support healthy nerve function
                  </p>
                </div>
              </div>
              <div>
                <button
                  style={{
                    height: '43.54px',
                    width: '219.24px',
                    backgroundColor: '#1A69BE',
                    color: '#ffffff',
                    fontFamily: 'Sora',
                    fontWeight: '600',
                    fontSize: '13.99px',
                    background:
                      'linear-gradient(96.14deg, #3A8EF6 -10.84%, #6F3AFA 196.74%)',
                    boxShadow: '0px 6.22px 17.88px 0px #4184F73D',
                    borderRadius: '77.75px',
                    border: 'none',
                  }}
                >
                  Buy Now
                </button>
              </div>
            </div>
            <div
              style={{
                height: '216.38px',
                width: '220.24px',
                borderRadius: '18.66px',
                padding: '24.88px',
                boxShadow: '0px 18.66px 24.88px -2.33px rgba(3, 9, 50, 0.04)',
                backgroundColor: ' #EDF9F6',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ height: '154.18px', width: '219.24px' }}>
                <div style={{ height: '80.65px', width: '219.24px' }}>
                  <div
                    style={{
                      height: '62.2px',
                      width: '62.2px',
                      borderRadius: '50%',
                      backgroundColor: ' rgba(47, 128, 237, 0.1)',
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}
                  >
                    <img
                      src={pic6}
                      alt=''
                      style={{ width: '31.1px', height: '31.1px' }}
                    />
                  </div>
                </div>
                <div
                  style={{
                    height: '73.53px',
                    width: '219.24px',
                    display: 'flex',
                    // justifyContent: 'space-',
                    gap: '12px',
                    flexDirection: 'column',
                  }}
                >
                  <p
                    style={{
                      color: '#000000',
                      fontFamily: 'Poppins',
                      fontWeight: '500',
                      fontSize: '18.72px',
                      lineHeight: '16.38px',
                      borderRadius: '50px',
                    }}
                  >
                    Skin Care
                  </p>
                  <p
                    style={{
                      color: '#6C87AE',
                      fontFamily: 'Sora',
                      fontWeight: '400',
                      fontSize: '10.92px',
                      lineHeight: '15.6px',
                    }}
                  >
                    Explore premium skincare products that nourish, protect, and
                    enhance your natural glow
                  </p>
                </div>
              </div>
              <div>
                <button
                  style={{
                    height: '43.54px',
                    width: '219.24px',
                    backgroundColor: '#1A69BE',
                    color: '#ffffff',
                    fontFamily: 'Sora',
                    fontWeight: '600',
                    fontSize: '13.99px',
                    background:
                      'linear-gradient(96.14deg, #3A8EF6 -10.84%, #6F3AFA 196.74%)',
                    boxShadow: '0px 6.22px 17.88px 0px #4184F73D',
                    borderRadius: '77.75px',
                    border: 'none',
                  }}
                >
                  Buy Now
                </button>
              </div>
            </div>
            <div
              style={{
                height: '216.38px',
                width: '220.24px',
                borderRadius: '18.66px',
                padding: '24.88px',
                boxShadow: '0px 18.66px 24.88px -2.33px rgba(3, 9, 50, 0.04)',
                backgroundColor: ' #EDF9F6',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ height: '154.18px', width: '219.24px' }}>
                <div style={{ height: '80.65px', width: '219.24px' }}>
                  <div
                    style={{
                      height: '62.2px',
                      width: '62.2px',
                      borderRadius: '50%',
                      backgroundColor: ' rgba(47, 128, 237, 0.1)',
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}
                  >
                    <img
                      src={pic7}
                      alt=''
                      style={{ width: '31.1px', height: '31.1px' }}
                    />
                  </div>
                </div>
                <div
                  style={{
                    height: '73.53px',
                    width: '219.24px',
                    display: 'flex',
                    // justifyContent: 'space-between',
                    gap: '12px',
                    flexDirection: 'column',
                  }}
                >
                  <p
                    style={{
                      color: '#000000',
                      fontFamily: 'Poppins',
                      fontWeight: '500',
                      fontSize: '18.72px',
                      lineHeight: '16.38px',
                      borderRadius: '50px',
                    }}
                  >
                    Men's Health
                  </p>
                  <p
                    style={{
                      color: '#6C87AE',
                      fontFamily: 'Sora',
                      fontWeight: '400',
                      fontSize: '10.92px',
                      lineHeight: '15.6px',
                    }}
                  >
                    Discover men’s health products designed to boost energy,
                    strength, and overall well-being.
                  </p>
                </div>
              </div>
              <div>
                <button
                  style={{
                    height: '43.54px',
                    width: '219.24px',
                    backgroundColor: '#1A69BE',
                    color: '#ffffff',
                    fontFamily: 'Sora',
                    fontWeight: '600',
                    fontSize: '13.99px',
                    background:
                      'linear-gradient(96.14deg, #3A8EF6 -10.84%, #6F3AFA 196.74%)',
                    boxShadow: '0px 6.22px 17.88px 0px #4184F73D',
                    borderRadius: '77.75px',
                    border: 'none',
                  }}
                >
                  Buy Now
                </button>
              </div>
            </div>
            <div
              style={{
                height: '216.38px',
                width: '220.24px',
                borderRadius: '18.66px',
                padding: '24.88px',
                boxShadow: '0px 18.66px 24.88px -2.33px rgba(3, 9, 50, 0.04)',
                backgroundColor: ' #EDF9F6',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ height: '154.18px', width: '219.24px' }}>
                <div style={{ height: '80.65px', width: '219.24px' }}>
                  <div
                    style={{
                      height: '62.2px',
                      width: '62.2px',
                      borderRadius: '50%',
                      backgroundColor: ' rgba(47, 128, 237, 0.1)',
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}
                  >
                    <img
                      src={pic8}
                      alt=''
                      style={{ width: '31.1px', height: '31.1px' }}
                    />
                  </div>
                </div>
                <div
                  style={{
                    height: '73.53px',
                    width: '219.24px',
                    display: 'flex',
                    // justifyContent: 'space-between',
                    gap: '12px',
                    flexDirection: 'column',
                  }}
                >
                  <p
                    style={{
                      color: '#000000',
                      fontFamily: 'Poppins',
                      fontWeight: '500',
                      fontSize: '18.72px',
                      lineHeight: '16.38px',
                      borderRadius: '50px',
                    }}
                  >
                    Women's Health
                  </p>
                  <p
                    style={{
                      color: '#6C87AE',
                      fontFamily: 'Sora',
                      fontWeight: '400',
                      fontSize: '10.92px',
                      lineHeight: '15.6px',
                    }}
                  >
                    Explore women’s health products that support hormonal
                    balance, vitality, and overall wellness
                  </p>
                </div>
              </div>
              <div>
                <button
                  style={{
                    height: '43.54px',
                    width: '219.24px',
                    backgroundColor: '#1A69BE',
                    color: '#ffffff',
                    fontFamily: 'Sora',
                    fontWeight: '600',
                    fontSize: '13.99px',
                    background:
                      'linear-gradient(96.14deg, #3A8EF6 -10.84%, #6F3AFA 196.74%)',
                    boxShadow: '0px 6.22px 17.88px 0px #4184F73D',
                    borderRadius: '77.75px',
                    border: 'none',
                  }}
                >
                  Buy Now
                </button>
              </div>
            </div>
          </div>
          <div
            style={{
              width: '349px',
              height: '54px',
              marginBottom: '2%',
              alignItems: 'flex-start',
              display: 'flex',
            }}
          >
            <p
              style={{
                fontFamily: 'Inter',
                fontWeight: '700',
                fontSize: '43.19px',
                lineHeight: '53.98px',
                letterSpacing: '0.6px',
              }}
            >
              Our Best Sellers
            </p>
          </div>
          <div
            style={{
              display: 'flex',
              height: '29px',
              justifyContent: 'flex-start',
              marginBottom: '2%',
            }}
          >
            <p
              style={{
                fontFamily: 'Inter',
                fontWeight: '400',
                fontSize: '22.18px',
                lineHeight: '28.84px',
                display: 'flex',
                justifyContent: 'flex-start',
                alignItems: 'flex-start',
              }}
            >
              Formulated with science-backed all-natural ingredients, our unique
              supplements support holistic health, healing & wellness.
            </p>
          </div>
          <div
            style={{
              height: '47.99px',
              width: '752px',
              display: 'flex',
              alignItems: 'flex-start',
              marginBottom: '5%',
            }}
          >
            <div
              style={{
                height: '47.99px',
                width: '197.94px',
                fontFamily: 'Inter',
                fontWeight: '700',
                fontSize: '21.59px',
                lineHeight: '23.99px',
                letterSpacing: '0.6px',
                borderRight: '1.2px solid #000000',
                alignItems: 'center',
                display: 'flex',
                // paddingLeft:'1%'
              }}
            >
              <p>Results-Driven</p>
            </div>
            <div
              style={{
                height: '47.99px',
                width: '178px',
                fontFamily: 'Inter',
                fontWeight: '700',
                fontSize: '21.59px',
                paddingLeft: '1%',
                lineHeight: '23.99px',
                letterSpacing: '0.6px',
                borderRight: '1.2px solid #000000',
                alignItems: 'center',
                display: 'flex',
              }}
            >
              <p>All-Natural</p>
            </div>
            <div
              style={{
                height: '47.99px',
                width: '178px',
                fontFamily: 'Inter',
                fontWeight: '700',
                fontSize: '21.59px',
                lineHeight: '23.99px',
                letterSpacing: '0.6px',
                paddingLeft: '1%',
                borderRight: '1.2px solid #000000',
                alignItems: 'center',
                display: 'flex',
              }}
            >
              <p>Non-GMO</p>
            </div>
            <div
              style={{
                height: '47.99px',
                width: '178px',
                fontFamily: 'Inter',
                paddingLeft: '1%',
                fontWeight: '700',
                fontSize: '21.59px',
                lineHeight: '23.99px',
                alignItems: 'center',
                display: 'flex',
                letterSpacing: '0.6px',
              }}
            >
              <p>Cruelty-Free</p>
            </div>
          </div>
          <div
            style={{
              height: '500px',
              gap: '50px',
              display: 'flex',
              justifyContent: 'center',
              // alignItems: 'center',
            }}
          >
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  height: '310.71px',
                  width: '234.67px',
                  backgroundColor: '#F4F6FA',
                  borderRadius: '10.33px',
                  marginBottom: '7%',
                }}
              >
                <img
                  src={pic9}
                  alt=''
                  style={{ height: '224.35px', width: '234.67px' }}
                />
              </div>
              <div
                style={{
                  justifyContent: 'center',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                }}
              >
                <p
                  style={{
                    fontFamily: 'Inter',
                    fontWeight: '700',
                    fontSize: '22.79px',
                    lineHeight: '31.19px',
                    paddingBottom: '2%',
                  }}
                >
                  Dent Pure
                </p>
                <Rating name='read-only' value={value} readOnly />
                <div
                  style={{
                    fontFamily: 'Inter',
                    fontWeight: '400',
                    fontSize: '21.59px',
                    lineHeight: '50.38px',
                    color: '#1A69BE',
                    height: '53px',
                    width: '161px',
                    marginTop: '3%',
                    justifyContent: 'center',
                    display: 'flex',
                    border: '1px solid #1A69BE',
                  }}
                >
                  Shop Now
                </div>
              </div>
            </div>
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  height: '310.71px',
                  borderRadius: '10.33px',
                  width: '234.67px',
                  backgroundColor: '#F4F6FA',
                  marginBottom: '7%',
                }}
              >
                <img
                  src={pic10}
                  alt=''
                  style={{ height: '224.35px', width: '234.67px' }}
                />
              </div>
              <div
                style={{
                  justifyContent: 'center',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                }}
              >
                <p
                  style={{
                    fontFamily: 'Inter',
                    fontWeight: '700',
                    fontSize: '22.79px',
                    lineHeight: '31.19px',
                    paddingBottom: '2%',
                  }}
                >
                  True Fem
                </p>
                <Rating name='read-only' value={value} readOnly />
                <div
                  style={{
                    fontFamily: 'Inter',
                    fontWeight: '400',
                    fontSize: '21.59px',
                    lineHeight: '50.38px',
                    color: '#1A69BE',
                    height: '53px',
                    width: '161px',
                    marginTop: '3%',
                    justifyContent: 'center',
                    display: 'flex',
                    border: '1px solid #1A69BE',
                  }}
                >
                  Shop Now
                </div>
              </div>
            </div>
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  borderRadius: '10.33px',
                  height: '310.71px',
                  width: '234.67px',
                  backgroundColor: '#F4F6FA',
                  marginBottom: '7%',
                }}
              >
                <img
                  src={pic11}
                  alt=''
                  style={{ height: '224.35px', width: '234.67px' }}
                />
              </div>
              <div
                style={{
                  justifyContent: 'center',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                }}
              >
                <p
                  style={{
                    fontFamily: 'Inter',
                    fontWeight: '700',
                    fontSize: '22.79px',
                    lineHeight: '31.19px',
                    paddingBottom: '2%',
                  }}
                >
                  Vita Renew
                </p>
                <Rating name='read-only' value={value} readOnly />
                <div
                  style={{
                    fontFamily: 'Inter',
                    fontWeight: '400',
                    fontSize: '21.59px',
                    lineHeight: '50.38px',
                    color: '#1A69BE',
                    height: '53px',
                    width: '161px',
                    marginTop: '3%',
                    justifyContent: 'center',
                    display: 'flex',
                    border: '1px solid #1A69BE',
                  }}
                >
                  Shop Now
                </div>
              </div>
            </div>
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  height: '310.71px',
                  width: '234.67px',
                  backgroundColor: '#F4F6FA',
                  borderRadius: '10.33px',
                  marginBottom: '7%',
                }}
              >
                <img
                  src={pic12}
                  alt=''
                  style={{ height: '224.35px', width: '234.67px' }}
                />
              </div>
              <div
                style={{
                  justifyContent: 'center',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                }}
              >
                <p
                  style={{
                    fontFamily: 'Inter',
                    fontWeight: '700',
                    fontSize: '22.79px',
                    lineHeight: '31.19px',
                    paddingBottom: '2%',
                  }}
                >
                  ProstaZen
                </p>
                <Rating name='read-only' value={value} readOnly />
                <div
                  style={{
                    fontFamily: 'Inter',
                    fontWeight: '400',
                    fontSize: '21.59px',
                    lineHeight: '50.38px',
                    color: '#1A69BE',
                    height: '53px',
                    width: '161px',
                    marginTop: '3%',
                    justifyContent: 'center',
                    display: 'flex',
                    border: '1px solid #1A69BE',
                  }}
                >
                  Shop Now
                </div>
              </div>
            </div>
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  height: '310.71px',
                  width: '234.67px',
                  backgroundColor: '#F4F6FA',
                  borderRadius: '10.33px',
                  marginBottom: '7%',
                }}
              >
                <img
                  src={pic13}
                  alt=''
                  style={{ height: '224.35px', width: '234.67px' }}
                />
              </div>
              <div
                style={{
                  justifyContent: 'center',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                }}
              >
                <p
                  style={{
                    fontFamily: 'Inter',
                    fontWeight: '700',
                    fontSize: '22.79px',
                    lineHeight: '31.19px',
                    paddingBottom: '2%',
                  }}
                >
                  Nerve Freedom
                </p>
                <Rating name='read-only' value={value} readOnly />
                <div
                  style={{
                    fontFamily: 'Inter',
                    fontWeight: '400',
                    fontSize: '21.59px',
                    lineHeight: '50.38px',
                    color: '#1A69BE',
                    height: '53px',
                    width: '161px',
                    marginTop: '3%',
                    justifyContent: 'center',
                    display: 'flex',
                    border: '1px solid #1A69BE',
                  }}
                >
                  Shop Now
                </div>
              </div>
            </div>
          </div>
          <div
            style={{
              height: '414px',
              backgroundImage: `url(${pic23})`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <p
              style={{
                // height: '162px',
                // width: '652px',
                marginTop: '2%',
                marginBottom: '0.5%',
                // border: '1px solid black',
                color: '#000000',
                fontFamily: 'Inter',
                fontWeight: '700',
                fontSize: '35.99px',
                lineHeight: '43.19px',
                letterSpacing: '0.6px',
                justifyContent: 'center',
                alignItems: 'center',
                display: 'flex',
              }}
            >
              A Brand That You Can Trust
            </p>
            <p
              style={{
                // height: '162px',
                // width: '652px',
                // marginTop: '4%',
                // border: '1px solid black',
                color: '#000000',
                fontFamily: 'Inter',
                fontWeight: '400',
                fontSize: '21.59px',
                lineHeight: '32.39px',
                letterSpacing: '0.6px',
                justifyContent: 'center',
                alignItems: 'center',
                display: 'flex',
              }}
            >
              Our results-driven supplements are made with premium & safe
              ingredients
            </p>
            <div
              style={{
                gap: '76px',
                display: 'flex',
                justifyContent: 'center',
                marginTop: '5%',
              }}
            >
              <img
                src={pic14}
                alt=''
                style={{ height: '62.38px', width: '83.97px' }}
              />
              <img
                src={pic15}
                alt=''
                style={{ height: '62.38px', width: '83.97px' }}
              />
              <img
                src={pic16}
                alt=''
                style={{ height: '62.38px', width: '83.97px' }}
              />
              <img
                src={pic17}
                alt=''
                style={{ height: '62.38px', width: '83.97px' }}
              />
              <img
                src={pic18}
                alt=''
                style={{ height: '62.38px', width: '83.97px' }}
              />
            </div>
            <div
              style={{
                display: 'flex',
                gap: '35px',
                height: '51px',
                alignItems: 'center',
                justifyContent: 'center',
                marginTop: '1%',
              }}
            >
              <p
                style={{
                  height: '51px',
                  width: '107px',
                  color: '#000000',
                  fontFamily: 'Inter',
                  fontWeight: '500',
                  fontSize: '21.59px',
                  lineHeight: '50.38px',
                  color: '#1A69BE',
                }}
              >
                All Natural
              </p>
              <p
                style={{
                  height: '51px',
                  width: '129px',
                  color: '#000000',
                  fontFamily: 'Inter',
                  fontWeight: '500',
                  fontSize: '21.59px',
                  lineHeight: '50.38px',
                  color: '#1A69BE',
                }}
              >
                Creulty-Free
              </p>
              <p
                style={{
                  height: '51px',
                  width: '139px',
                  color: '#000000',
                  fontFamily: 'Inter',
                  fontWeight: '500',
                  fontSize: '21.59px',
                  lineHeight: 'px',
                  color: '#1A69BE',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                Money-back Guarantee
              </p>
              <p
                style={{
                  height: '51px',
                  width: '139px',
                  color: '#000000',
                  fontFamily: 'Inter',
                  fontWeight: '500',
                  fontSize: '21.59px',
                  lineHeight: '50.38px',
                  color: '#1A69BE',
                }}
              >
                Giving Back
              </p>
              <p
                style={{
                  height: '51px',
                  width: '107px',
                  color: '#000000',
                  fontFamily: 'Inter',
                  fontWeight: '500',
                  fontSize: '21.59px',
                  lineHeight: '50.38px',
                  color: '#1A69BE',
                }}
              >
                Non-GMO
              </p>
            </div>
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              flexDirection: 'column',
              height: '108px',
              marginTop: '2%',
              color: '#000000',
              fontFamily: 'Inter',
              fontWeight: '700',
              fontSize: '43.19px',
              lineHeight: '53.98px',
              letterSpacing: '0.6px',
              alignItems: 'center',
            }}
          >
            <p>Health Care Desk </p>
            <p>The Future Of Smart Health</p>
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                display: 'flex',
                height: '94px',
                width: '1400px',
                marginTop: '2%',
                color: ' rgba(0, 0, 0, 0.75)',
                fontFamily: 'light',
                fontWeight: '300',
                fontSize: '21.59px',
                lineHeight: '31.19px',
                letterSpacing: '0.6px',
              }}
            >
              <p>
                At Health Care Desk, we are committed to producing supplements
                that harness the power of all-natural superfoods. Our products
                help support the body's natural processes, improving our
                customers' quality of life.
              </p>
            </div>
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-evenly',
              marginTop: '3%',
            }}
          >
            <img
              src={pic19}
              alt=''
              style={{ width: '465px', height: '414.46px' }}
            />
            <div
              style={{ display: 'flex', gap: '5%', flexDirection: 'column' }}
            >
              <div
                style={{
                  height: '92px',
                  gap: '2%',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <p
                  style={{
                    width: '439px',
                    color: '#000000',
                    fontFamily: 'Inter',
                    fontWeight: '700',
                    fontSize: '33.59px',
                    lineHeight: '45.59px',
                  }}
                >
                  100% Natural Components
                </p>
                <p
                  style={{
                    // display: 'flex',
                    // height: '32px',
                    width: '441px',
                    // marginTop: '2%',
                    color: '#000000',
                    fontFamily: 'Inter',
                    fontWeight: '500',
                    fontSize: '21.59px',
                    lineHeight: '31.19px',
                    letterSpacing: '0.6px',
                  }}
                >
                  Nature-Powered Wellness You Can Trust
                </p>
              </div>
              <div
                style={{
                  // display: 'flex',
                  height: '219px',
                  width: '627px',
                  // marginTop: '2%',
                  color: ' rgba(0, 0, 0, 0.75)',
                  fontFamily: 'Inter',
                  // fontStyle:'light',
                  fontWeight: '300',
                  fontSize: '21.59px',
                  lineHeight: '31.19px',
                  letterSpacing: '0.6px',
                }}
              >
                <p>
                  We harness the goodness of nature to create supplements
                  enriched with premium, research-backed superfood extracts.
                  Each formula is carefully crafted to promote overall vitality
                  and deliver proven health benefits. At Health Desk Care, we
                  uphold the highest standards of quality, safety, and
                  regulatory compliance, ensuring every product you choose is
                  both effective and trustworthy.
                </p>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  height: '52.78px',
                  width: '239.93px',
                  color: '#1A69BE',
                  fontFamily: 'Inter',
                  fontWeight: '400',
                  fontSize: '21.59px',
                  lineHeight: '50.38px',
                  border: '1px solid #1A69BE',
                }}
              >
                Learn More
              </div>
            </div>
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-evenly',
              // alignItems:'center',
              marginTop: '10%',
            }}
          >
            <div
              style={{ display: 'flex', gap: '7%', flexDirection: 'column' }}
            >
              <div
                style={{
                  height: '94px',
                  gap: '3%',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <p
                  style={{
                    width: '515px',
                    color: '#000000',
                    fontFamily: 'Inter',
                    fontWeight: '700',
                    fontSize: '33.59px',
                    lineHeight: '45.59px',
                  }}
                >
                  Research-Backed Formulations
                </p>
                <p
                  style={{
                    // display: 'flex',
                    // height: '32px',
                    width: '542px',
                    // marginTop: '2%',
                    color: '#000000',
                    fontFamily: 'Inter',
                    fontWeight: '500',
                    fontSize: '23.99px',
                    lineHeight: '31.19px',
                    letterSpacing: '0.6px',
                  }}
                >
                  Formulated with Clinically Tested Ingredients
                </p>
              </div>
              <div
                style={{
                  // display: 'flex',
                  height: '125px',
                  width: '632px',
                  // marginTop: '2%',
                  color: ' rgba(0, 0, 0, 0.75)',
                  fontFamily: 'Inter',
                  // fontStyle:'light',
                  fontWeight: '300',
                  fontSize: '21.59px',
                  lineHeight: '31.19px',
                  letterSpacing: '0.6px',
                }}
              >
                <p>
                  We combine the expertise of our physicians with the latest
                  health data and medical research, ensuring every supplement is
                  thoughtfully formulated for maximum benefit.
                </p>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  height: '52.78px',
                  width: '239.93px',
                  color: '#1A69BE',
                  fontFamily: 'Inter',
                  fontWeight: '400',
                  fontSize: '21.59px',
                  lineHeight: '50.38px',
                  border: '1px solid #1A69BE',
                }}
              >
                Learn More
              </div>
            </div>
            <img
              src={pic20}
              alt=''
              style={{ width: '465px', height: '414px' }}
            />
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-evenly',
              // alignItems:'center',
              marginTop: '10%',
            }}
          >
            <img
              src={pic21}
              alt=''
              style={{ width: '465px', height: '414px' }}
            />
            <div
              style={{ display: 'flex', gap: '7%', flexDirection: 'column' }}
            >
              <div
                style={{
                  height: '92px',
                  gap: '3%',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <p
                  style={{
                    width: '502px',
                    color: '#000000',
                    fontFamily: 'Inter',
                    fontWeight: '700',
                    fontSize: '33.59px',
                    lineHeight: '45.59px',
                  }}
                >
                  Eco-Conscious Manufacturing
                </p>
                <p
                  style={{
                    // display: 'flex',
                    // height: '32px',
                    width: '395px',
                    // marginTop: '2%',
                    color: '#000000',
                    fontFamily: 'Inter',
                    fontWeight: '500',
                    fontSize: '23.99px',
                    lineHeight: '31.19px',
                    letterSpacing: '0.6px',
                  }}
                >
                  Sustainable from Source to Shelf
                </p>
              </div>
              <div
                style={{
                  height: '219px',
                  width: '627px',
                  color: ' rgba(0, 0, 0, 0.75)',
                  fontFamily: 'Inter',
                  fontWeight: '100',
                  fontSize: '21.59px',
                  lineHeight: '31.19px',
                  letterSpacing: '0.6px',
                }}
              >
                <p>
                  Our supplements are crafted in certified facilities that meet
                  and exceed industry standards — ensuring exceptional quality
                  while minimizing environmental impact. Through eco-friendly
                  processes and a commitment to reducing our carbon footprint,
                  we create wellness solutions that are as good for the planet
                  as they are for you.
                </p>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  height: '52.78px',
                  width: '239.93px',
                  color: '#1A69BE',
                  fontFamily: 'Inter',
                  fontWeight: '400',
                  fontSize: '21.59px',
                  lineHeight: '50.38px',
                  border: '1px solid #1A69BE',
                }}
              >
                Learn More
              </div>
            </div>
          </div>
        </div>
        <div
          style={{
            height: '516px',
            backgroundImage: `url(${pic22})`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            marginTop: '7%',
          }}
        >
          <p
            style={{
              // height: '162px',
              // width: '652px',
              marginTop: '4%',
              color: '#FFFFFF',
              fontFamily: 'Inter',
              fontWeight: '700',
              fontSize: '43.19px',
              lineHeight: '53.98px',
              letterSpacing: '0.6px',
              justifyContent: 'center',
              alignItems: 'center',
              display: 'flex',
            }}
          >
            Our Charitable Initiatives
          </p>
          <p
            style={{
              height: '54px',
              width: '626px',
              color: '#ffffff',
              fontFamily: 'Inter',
              fontWeight: '700',
              fontSize: '43.19px',
              lineHeight: '53.98px',
              letterSpacing: '0.6px',
              justifyContent: 'center',
              alignItems: 'center',
              display: 'flex',
            }}
          >
            Health Care Desk Gives Back
          </p>
          <p
            style={{
              height: '33px',
              width: '1296px',
              color: '#ffffff',
              marginTop: '1%',
              // marginBottom:'3%',
              fontFamily: 'Inter',
              fontWeight: '400',
              fontSize: '21.59px',
              lineHeight: '32.39px',
              letterSpacing: '0.6px',
              justifyContent: 'center',
              alignItems: 'center',
              display: 'flex',
            }}
          >
            At Health Care Desk, a portion of our profits are committed to
            supporting charities and global health research initiatives.{' '}
          </p>
          <div
            style={{
              gap: '60px',
              display: 'flex',
              justifyContent: 'center',
              marginTop: '5%',
              width: '1283.68px',
              height: '87.57px',
            }}
          >
            <img
              src={pic34}
              alt=''
              style={{ width: '215.93px', height: '87.57px' }}
            />
            <img
              src={pic24}
              alt=''
              style={{ width: '196.74px', height: '59.98px' }}
            />
            <img
              src={pic25}
              alt=''
              style={{ width: '236.33px', height: '52.78pxpx' }}
            />
            <img
              src={pic26}
              alt=''
              style={{ width: '199.14px', height: '56.38pxpx' }}
            />
            <img
              src={pic27}
              alt=''
              style={{ width: '195.54px', height: '79.18pxpx' }}
            />
          </div>
        </div>
        <p
          style={{
            // height: '54px',
            // width: '684px',
            marginTop: '4%',
            marginBottom: '4%',
            color: '#000000',
            fontFamily: 'Inter',
            fontWeight: '700',
            fontSize: '43.19px',
            lineHeight: '53.98px',
            letterSpacing: '0.6px',
            justifyContent: 'center',
            alignItems: 'center',
            display: 'flex',
          }}
        >
          Verified Customer Testimonials
        </p>
        {/* <div><img src={pic28} alt='' />
        <img src={pic29} alt='' />
        <img src={pic30} alt='' /></div> */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <img
            src={pic31}
            alt=''
            style={{
              width: '212px',
              height: '113px',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          />
          <div
            style={{
              border: '1.2px solid #1A69BE',
              width: '203.94px',
              height: '43.19px',
              display: 'flex',
              color: '#1A69BE',
              fontFamily: 'Inter',
              fontWeight: '400',
              lineHeight: '40.79px',
              fontSize: '21.59',
              justifyContent: 'center',
              alignItems: 'center',
              marginBottom: '1.5%',
            }}
          >
            Follow Us
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              height: '40px',
              width: '208px',
              gap: '8%',
              // flexDirection: 'row',
            }}
          >
            <FaFacebook size={40} color='#2AABED' />
            <AiFillTwitterCircle size={40} color='#2AABED' />
            <FaTelegram size={40} color='#2AABED' />
            <FaLinkedin size={40} color='#2AABED' />
          </div>
        </div>
        <div
          style={{
            backgroundColor: '#F2F3F5',
            marginTop: '7%',
            display: 'flex',
            height: '250px',
            paddingTop: '6%',
            paddingLeft: '10%',
            paddingRight: '10%',
            justifyContent: 'space-between',
            gap: '10%',
          }}
        >
          <div style={{ display: 'flex', gap: '7%', flexDirection: 'column' }}>
            <p
              style={{
                width: '250px',
                height: '36px',
                display: 'flex',
                color: '#000000',
                fontFamily: 'Inter',
                fontWeight: '500',
                lineHeight: '35.99px',
                fontSize: '28.79px',
                letterSpacing: '0.6px',
                // justifyContent: 'center',
                // alignItems: 'center',
              }}
            >
              Have a Question?
            </p>
            <p
              style={{
                // border: '1.2px solid #1A69BE',
                width: '308.3px',
                height: '94px',
                display: 'flex',
                color: ' rgba(0, 0, 0, 0.75)',
                fontFamily: 'Inter',
                fontWeight: '300',
                lineHeight: '31.19px',
                fontSize: '21.59px',
                justifyContent: 'center',
                alignItems: 'start',
              }}
            >
              Check out our FAQs where we answer the most commonly asked
              questions
            </p>
            <div
              style={{
                border: '1.2px solid #1A69BE',
                width: '203.94px',
                height: '43.19px',
                display: 'flex',
                color: '#1A69BE',
                fontFamily: 'Inter',
                fontWeight: '400',
                lineHeight: '40.79px',
                fontSize: '19.19px',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              Read FAQs
            </div>
          </div>
          <div style={{ display: 'flex', gap: '7%', flexDirection: 'column' }}>
            <p
              style={{
                width: '241px',
                height: '36px',
                display: 'flex',
                color: '#000000',
                fontFamily: 'Inter',
                fontWeight: '500',
                lineHeight: '35.99px',
                fontSize: '28.79px',
                letterSpacing: '0.6px',
                // justifyContent: 'center',
                // alignItems: 'center',
              }}
            >
              Connect With Us
            </p>
            <p
              style={{
                width: '309.5px',
                height: '63px',
                display: 'flex',
                color: ' rgba(0, 0, 0, 0.75)',
                fontFamily: 'Inter',
                fontWeight: '300',
                lineHeight: '31.19px',
                fontSize: '21.59px',
                letterSpacing: '0.6px',
                justifyContent: 'center',
                alignItems: 'start',
              }}
            >
              Enjoy free shipping for all orders.
            </p>
            <div
              style={{
                width: '207px',
                height: '39px',
                display: 'flex',
                color: '#00000',
                fontFamily: 'Inter',
                fontWeight: '700',
                lineHeight: '38.39px',
                letterSpacing: '0.6px',
                fontSize: '23.99px',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              1-800-822-7777
            </div>
          </div>
          <div style={{ display: 'flex', gap: '7%', flexDirection: 'column' }}>
            <p
              style={{
                width: '195px',
                height: '36px',
                display: 'flex',
                color: '#000000',
                fontFamily: 'Inter',
                fontWeight: '500',
                lineHeight: '35.99px',
                fontSize: '28.79px',
                letterSpacing: '0.6px',
              }}
            >
              We're Social
            </p>
            <p
              style={{
                width: '308.277px',
                height: '32px',
                display: 'flex',
                color: ' rgba(0, 0, 0, 0.75)',
                fontFamily: 'Inter',
                fontWeight: '300',
                lineHeight: '31.19px',
                letterSpacing: '0.6px',
                fontSize: '21.59px',
              }}
            >
              Like us, love us, follow us!
            </p>
          </div>
        </div>
        <div
          style={{
            backgroundColor: 'var(--color-azure-42, #1A69BE)',
            height: '121px',
            display: 'flex',
            justifyContent: 'space-around',
            alignItems: 'center',
          }}
        >
          <div style={{ color: '#ffffff' }}>
            <p
              style={{
                width: '561.59px',
                height: '40px',
                display: 'flex',
                color: ' #ffffff',
                fontFamily: 'Inter',
                fontWeight: '500',
                lineHeight: '40px',
                fontSize: '34.31px',
              }}
            >
              Let's Grow Together
            </p>
            <p
              style={{
                width: '561.59px',
                height: '26px',
                display: 'flex',
                color: '#ffffff',
                fontFamily: 'Inter',
                fontWeight: '400',
                lineHeight: '26px',
                fontSize: '17.58px',
                marginTop: '1%',
              }}
            >
              We'll keep it simple. Only the news and updates you need.
            </p>
          </div>
          <div style={{ display: 'flex', height: '54px', width: '585px' }}>
            <TextField
              id='outlined-basic'
              label='Please Enter Your Email'
              variant='outlined'
              style={{
                background: 'var(--color-azure-38, #145EAD)',
                width: '438.75px',
              }}
            />
            <div
              style={{
                backgroundColor: '#ffffff',
                color: '#000000',
                width: '146.25px',
                fontWeight: '600',
                fontFamily: 'Inter',
                fontSize: '20px',
                lineHeight: '30px',
                justifyContent: 'center',
                alignItems: 'center',
                display: 'flex',
              }}
            >
              Submit
            </div>
          </div>
        </div>
        <div
          style={{
            height: '263.92px',
            display: 'flex',
            backgroundColor: '#FAFAFA',
            marginTop: '2%',
            // flexDirection: 'column',
          }}
        >
          <div style={{ paddingLeft: '10%', paddingRight: '3%' }}>
            <img
              src={pic32}
              alt=''
              style={{ width: '130px', height: '103px' }}
            />
            <p
              style={{
                color: '#5C5C5C',
                width: '369.1px',
                fontWeight: '400',
                height: '104px',
                fontFamily: 'Inter',
                fontSize: '17px',
                lineHeight: '150%',
                // justifyContent: 'center',
                // alignItems: 'center',
                display: 'flex',
              }}
            >
              Address: 7823 Red Oak Trail, Austin, TX, 78745, United States
              Phone: (512) 555-2376 Email: Ereforce@outlook.com
            </p>
          </div>
          <div style={{ borderLeft: '1.2px solid #000000' }}>
            <p
              style={{
                color: '#1A69BE',
                width: '123px',
                fontWeight: '600',
                height: '24px',
                fontFamily: 'Inter',
                fontSize: '19.19px',
                lineHeight: '23.99px',
                display: 'flex',
                marginTop: '12%',
                marginBottom: '5%',
                marginLeft: '25%',
              }}
            >
              Our Products
            </p>
            <div
              style={{
                display: 'flex',
                gap: '50%',
                alignItems: 'center',
                marginLeft: '25%',
              }}
            >
              <div
                style={{
                  height: '148.76px',
                  width: '90px',
                  color: '#5C5C5C',
                  fontWeight: '400',
                  fontFamily: 'Inter',
                  fontSize: '16.79px',
                  lineHeight: '23.99px',
                  gap: '5%',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <p style={{ height: '24px', width: '90px' }}>Vita Renew</p>
                <p style={{ height: '24px', width: '90px' }}>Testobites</p>
                <p style={{ height: '24px', width: '90px' }}>Audizen</p>
                <p style={{ height: '24px', width: '100px' }}>Nerve Flow</p>
                <p style={{ height: '24px', width: '90px' }}>Uro flow</p>
              </div>
              <div
                style={{
                  height: '148.76px',
                  width: '90px',
                  color: '#5C5C5C',
                  fontWeight: '400',
                  fontFamily: 'Inter',
                  fontSize: '16.79px',
                  lineHeight: '23.99px',
                  gap: '5%',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <p style={{ height: '24px', width: '90px' }}>Vita Renew</p>
                <p style={{ height: '24px', width: '90px' }}>Testobites</p>
                <p style={{ height: '24px', width: '90px' }}>Audizen</p>
                <p style={{ height: '24px', width: '100px' }}>Nerve Flow</p>
                <p style={{ height: '24px', width: '90px' }}>Uro flow</p>
              </div>
              <div
                style={{
                  height: '148.76px',
                  width: '90px',
                  color: '#5C5C5C',
                  fontWeight: '400',
                  fontFamily: 'Inter',
                  fontSize: '16.79px',
                  lineHeight: '23.99px',
                  gap: '5%',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <p style={{ height: '24px', width: '90px' }}>Vita Renew</p>
                <p style={{ height: '24px', width: '90px' }}>Testobites</p>
                <p style={{ height: '24px', width: '90px' }}>Audizen</p>
                <p style={{ height: '24px', width: '100px' }}>Nerve Flow</p>
                <p style={{ height: '24px', width: '90px' }}>Uro flow</p>
              </div>
              <div
                style={{
                  height: '148.76px',
                  width: '90px',
                  color: '#5C5C5C',
                  fontWeight: '400',
                  fontFamily: 'Inter',
                  fontSize: '16.79px',
                  lineHeight: '23.99px',
                  gap: '5%',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <p style={{ height: '24px', width: '90px' }}>Vita Renew</p>
                <p style={{ height: '24px', width: '90px' }}>Testobites</p>
                <p style={{ height: '24px', width: '90px' }}>Audizen</p>
                <p style={{ height: '24px', width: '100px' }}>Nerve Flow</p>
                <p style={{ height: '24px', width: '90px' }}>Uro flow</p>
              </div>
            </div>
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            height: '202px',
            // width:'1440px',
            backgroundColor: '#E7E6E6',
          }}
        >
          <div
            style={{
              display: 'flex',
              height: '152px',
              width: '1370px',
              justifyContent: 'center',
              flexDirection: 'column',
              backgroundColor: '#E7E6E6',
              gap: '3%',
            }}
          >
            <div
              style={{
                height: '48px',
                width: '1370px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <p
                style={{
                  height: '32px',
                  width: '600px',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  color: '#5C5C5C',
                  fontWeight: '400',
                  fontFamily: 'Inter',
                  fontSize: '15.5px',
                  lineHeight: '24px',
                }}
              >
                These statements have not been evaluated by the Food and Drug
                Administration.
              </p>
              <p
                style={{
                  height: '28px',
                  width: '800px',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  color: '#5C5C5C',
                  fontWeight: '400',
                  fontFamily: 'Inter',
                  fontSize: '15.5px',
                  lineHeight: '24px',
                }}
              >
                These products are not intended to diagnose,treat, cure or
                prevent any disease. Individual results may vary.
              </p>
            </div>
            <div
              style={{
                // alignItems: 'center',
                display: 'flex',
                justifyContent: 'center',
              }}
            >
              <img
                src={pic33}
                alt=''
                style={{
                  height: '36px',
                  width: '255px',
                  alignItems: 'center',
                  display: 'flex',
                  justifyContent: 'center',
                }}
              />
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginTop: '2%',
              }}
            >
              <div>
                <p
                  style={{
                    color: '#434343',
                    fontWeight: '400',
                    fontFamily: 'Inter',
                    fontSize: '15.5px',
                    lineHeight: '20px',
                  }}
                >
                  © 2025, Health Desk Clinic. All Rights Reserved.
                </p>
              </div>
              <div
                style={{
                  display: 'flex',
                  width:'437.29px',
                  color: '#434343',
                  fontWeight: '400',
                  fontFamily: 'Inter',
                  fontSize: '15.88px',
                  lineHeight: '20px',
                  gap: '2%',
                }}
              >
                <div>
                  <p>Terms And Conditions</p>
                </div>
                <div
                  style={{
                    height: '20px',
                    width: '15px',
                    color: '#434343',
                    alignItems: 'center',
                    display: 'flex',
                    justifyContent: 'center',
                  }}
                >
                  |
                </div>
                <div>
                  <p>Privacy Policy</p>
                </div>
                <div
                  style={{
                    height: '20px',
                    width: '15px',
                    color: '#434343',
                    alignItems: 'center',
                    display: 'flex',
                    justifyContent: 'center',
                  }}
                >
                  |
                </div>
                <div>
                  <p>Contact Us</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
