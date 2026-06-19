import { useEffect } from "react";
import { Star, ArrowLeft, ArrowRight, Play } from "lucide-react";

function Testimonials() {
const avatars = [
"https://i.pravatar.cc/100?img=1",
"https://i.pravatar.cc/100?img=2",
"https://i.pravatar.cc/100?img=3",
"https://i.pravatar.cc/100?img=4",
"https://i.pravatar.cc/100?img=5",
"https://i.pravatar.cc/100?img=6",
"https://i.pravatar.cc/100?img=7",
"https://i.pravatar.cc/100?img=8",
"https://i.pravatar.cc/100?img=9",
"https://i.pravatar.cc/100?img=10",
"https://i.pravatar.cc/100?img=11",
];
useEffect(() => {
  const style = document.createElement("style");

  style.innerHTML = `
    .orbit-ring{
      position:absolute;
      width:700px;
      height:1000px;
      left:50%;
      top:-720px;
      transform:translateX(-50%);
      animation:rotateRing 40s linear infinite;
    }

    .avatar-node{
      position:absolute;
      left:50%;
      top:50%;
      transform-origin:0 430px;
    }

    .avatar-node img{
      width:72px;
      height:72px;
      border-radius:999px;
      border:4px solid white;
      object-fit:cover;
      box-shadow:0 10px 30px rgba(0,0,0,.15);
      animation:counterRotate 40s linear infinite;
    }

    @keyframes rotateRing{
      from{
        transform:translateX(-50%) rotate(0deg);
      }
      to{
        transform:translateX(-50%) rotate(360deg);
      }
    }

    @keyframes counterRotate{
      from{
        transform:rotate(0deg);
      }
      to{
        transform:rotate(-360deg);
      }
    }
  `;

  document.head.appendChild(style);

  return () => document.head.removeChild(style);
}, []);

return ( <section className="bg-[#f6f4f1] py-24"> <div className="max-w-6xl mx-auto px-6">


    {/* TOP AREA */}

   <div className="relative h-[420px] overflow-hidden bg-[#efefef] rounded-t-[8px]">

  <div className="orbit-ring">

    {avatars.map((img, i) => (
      <div
        key={i}
        className="avatar-node"
        style={{
          transform: `rotate(${-90 + i * 18}deg)`
        }}
      >
        <img src={img} alt="" />
      </div>
    ))}

  </div>

  {/* BLUR SHADOW LEFT */}
  <div className="absolute left-[130px] bottom-[40px] w-20 h-20 bg-black/10 rounded-full blur-2xl"></div>

  {/* BLUR SHADOW RIGHT */}
  <div className="absolute right-[130px] bottom-[40px] w-20 h-20 bg-black/10 rounded-full blur-2xl"></div>

  <div className="absolute inset-0 flex flex-col items-center justify-center z-10">

    <h2 className="text-[58px] font-bold text-black leading-none">
      100+ clients getting
    </h2>

    <h3 className="text-[44px] italic font-light text-black mt-1">
      better design, faster.
    </h3>

    <button className="mt-5 bg-white shadow-lg px-5 py-2 rounded-full text-xs">
      Book a 15-min intro call
    </button>

  </div>

</div>

    {/* BENTO GRID */}

    <div className="bg-[#f8f4ef] rounded-[40px] p-8">

      <div className="grid lg:grid-cols-3 gap-6">

        {/* LEFT */}

        <div className="space-y-6">

          <div className="bg-white rounded-3xl p-5 shadow-md">

            <div className="flex items-center justify-between">

              <div>
                <div className="flex text-orange-500">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      fill="currentColor"
                    />
                  ))}
                </div>

                <p className="text-xs text-gray-500 mt-2">
                  Based on 110+ reviews
                </p>
              </div>

              <h3 className="font-bold text-2xl">
                4.8
              </h3>

            </div>

          </div>

          <div className="relative overflow-hidden rounded-3xl">

            <img
              src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=1200"
              alt=""
              className="w-full h-[420px] object-cover"
            />

            <button className="absolute bottom-6 left-6 bg-white px-5 py-3 rounded-full flex items-center gap-2 shadow-lg">
              <Play size={14} fill="orange" />
              Testimonial
            </button>

          </div>

        </div>

        {/* CENTER */}

        <div className="space-y-6">

          <div className="bg-orange-500 rounded-3xl p-8 text-white h-[250px] flex flex-col justify-between">

            <span className="bg-white/20 px-4 py-1 rounded-full text-xs w-fit">
              Achievements
            </span>

            <div>

              <h3 className="text-6xl font-bold">
                2,1 → 4,3
              </h3>

              <p className="mt-4 text-sm">
                Improved project efficiency within a
                single quarter.
              </p>

            </div>

          </div>

          <div className="bg-white rounded-3xl p-8 shadow-md">

            <p className="text-xl leading-relaxed text-slate-700">
              I actually look forward to using the
              platform every day — it's intuitive,
              collaborative and helps me stay focused.
            </p>

            <div className="flex items-center justify-between mt-8">

              <div className="flex items-center gap-3">

                <img
                  src="https://i.pravatar.cc/100?img=10"
                  alt=""
                  className="w-12 h-12 rounded-full"
                />

                <div>
                  <h4 className="font-bold">
                    Tomas Barton
                  </h4>

                  <p className="text-sm text-gray-500">
                    Product Designer
                  </p>
                </div>

              </div>

              <div className="flex gap-2">

                <button className="w-12 h-12 rounded-full bg-orange-500 text-white flex items-center justify-center">
                  <ArrowLeft size={18} />
                </button>

                <button className="w-12 h-12 rounded-full bg-orange-500 text-white flex items-center justify-center">
                  <ArrowRight size={18} />
                </button>

              </div>

            </div>

          </div>

        </div>

        {/* RIGHT */}

        <div>

          <div className="bg-slate-900 rounded-3xl p-8 h-[250px] text-white flex flex-col justify-between relative overflow-hidden">

            <span className="bg-orange-500 px-4 py-1 rounded-full text-xs w-fit">
              Numbers
            </span>

            <div>

              <h3 className="text-7xl font-bold">
                43.3%
              </h3>

              <p className="text-slate-300 mt-4 text-sm">
                Average performance boost reported by teams.
              </p>

            </div>

            <div className="absolute -top-10 -right-10 w-48 h-48 border-[12px] border-orange-500 rounded-full opacity-70"></div>

          </div>

        </div>

      </div>

    </div>

  </div>
</section>


);
}

export default Testimonials;
