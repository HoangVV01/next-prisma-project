"use client";
import { SectionHeader } from "@/components/section-header";
import { ArticleCard } from "@/components/article-card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { useEffect, useState } from "react";

type ContentsItem = { id: number; title: string; url: string; alt: string, type: string };

export default function Home() {
  const [newsItems, setNewsItems] = useState<ContentsItem[]>([]);

  useEffect(() => {
    fetch("/api/contents")
      .then((res) => res.json())
      .then((data: ContentsItem[]) => setNewsItems(Array.isArray(data) ? data : []))
      .catch(() => setNewsItems([]));
  }, []);

  const news = newsItems.filter((item) => item.type === "NEWS").slice(0, 2);
  const training = newsItems
    .filter((item) => item.type === "TRAINING")
    .slice(0, 2);

  const fridayShare = [
    "https://lh5.googleusercontent.com/InZ0qP7Ougg5K7TP46GxyxlTicG9_ooie_ssibbXXgFHhuTgjEiAs5_btiXcNqb4e3MYU1SqYA3Hn8eRnjUdtiGNu5ehKpd2zklJxdDg-pvHbr6XHm1HPfumlu4CHEw5yL9hAZ7zy5g=w16383",
    "https://lh5.googleusercontent.com/G1nZ7ASBOK382hEB_KdOwe4lIMoPDrV4RXeHEiDdWuHVVn--08dCNcDEt2Old6E5CbrfawJsJEY3UENczriSsRpx538q7_yYGxD3Mh_K78bKL9sToWGtdZUVrLtH_WZi7Bfxka7NjBY=w16383",
    "https://lh3.googleusercontent.com/QqJOOpQYvWXjUttBYB0BNq8QSGf9FreyxJbGyEl68YllHPVlQ3DPOdebqVh1KkN4ngAwz4iB2YSdX9SnEvv6U0mfcJX9IuwCX9dEGbS2rBGe1y8HQo_kRXJ1DwNjhIRj3w7NB5rTE2k=w16383",
    "https://lh5.googleusercontent.com/v_eVfa55j_u5sNAICm0ZF4_jc1Pq0NPv6QZA5AiNq5pPUAxqeHCW8DK2t3GjR_38BOzBjrK-D6eD0UA87tucV6pzYHmn53Ni6k-8MCc2WmTC0fEs6vey201WtHMPFllv9ELXp-5iusU=w16383",
    "https://lh3.googleusercontent.com/GX6B12E_BPRq5gArydc3dxHmO0y2goP45GkkIDclefUVDgH-sE56X7v0u-AY9PRpQucaOV91goP9kXFljL1qg5WrK7gQDpWx_N_mwbIKZf0ayXwkoKDXA-YlO-Ctp96EOJRmU-9eQAM=w16383",
    "https://lh4.googleusercontent.com/m8GwBdtzBq1M590HcHV_9BhCiNmOkZ4GcqeROgxZ9av_wN8EKnXoyHP26VzNqlvBqDcMSGDQlhQeBN-I-JFEBMyf38EJc5cSfPdhnRQ39YNmileiYru5OnkJFMms_nQ4Wf455K3m0q8=w16383"
  ];

  const ubHighlights = [
    "https://lh4.googleusercontent.com/SFUcvy1lPw9il2mnJd9ErSNticzR3Lfo4Xj9-r4Bif4GoC6fkHDL0miunrBHgd-3e3dZR-s6iJlxxVoM3DVv1d-4vBg2c93lmAYn_jE5G2QJMKcRngtmRc-sySJF98DRFfbCziffGP4=w16383",
    "https://lh3.googleusercontent.com/hid9olVqmdqtSSsWWp-EIgWVqf9-MSZh8lV77lmUKCssYqeT2FszdKHFOJupagcKOeTo3g2n-XWTfScIHFgByAk1AKtULuI75tKeHCjJ0SvBipODsZlUbFuuy58NRl42eYadZ8gPv7A=w16383",
    "https://lh5.googleusercontent.com/HQTCZ4oI_pa6LVs_gih7_r9yPRdicOWcYE0FluJR1akWyI5z5ErAZkdf2eKKMgbJMs8nYQSTQ8Yso09It5EUkGB0niVu3vnJG_BbDiKTdZn3NTX7VrDwIT2OKmEiVlhVNGfRPU1BNdI=w16383",
    "https://lh3.googleusercontent.com/Dvb_HYhkolZ2_LLOR-LFAlfeU76e47nd-yHDUmlG8SSsja32PnlCUcBCKk6JesYBemzOoTEOPM5sCyZgMAOet9EkjaRPAaTg9UMn4bg3Nz7zEitmTAYU_mrgiRur6m4E8Z7nKZLX5bI=w16383",
    "https://lh6.googleusercontent.com/pW7gw266e3mcLbrM3cVEWG3SSw9mqJjSsAQmsZeTkRdohBO6h7j20XlMyA03tJuYQi4c2shH4rjGobsdP3ehbb5oFNkIjO8E6jVKc1FZ-RQ9niStWFPQKBJ45VuBh1d9YhTOT_KN8w=w16383",
  ];

  const monthlyBooks = [
    "https://lh3.googleusercontent.com/t9C6iEAZG-yIbhScThmFuJU9ILDenizDGHBeTvLcn5aA8VyLEs-oP8bqJVzO4IXdrUsReowTWDSJe-1mMzaw8mNjLtojYuLp6dNG2tIFgSa1JN6J3fwrNd6SLEFYYW68n5Ag6ctlZek=w16383",
    "https://lh3.googleusercontent.com/xp0ezYweJjx1dL00aGwi59Uc3GK99acvFc4J1VPp01A2BbkqimvTsuyItCO9z7_2yW-ASG3VATFRLhUZnx1bmwYigtPyYRzIPGcHV8orVnfzrpznoWFFWRER_gUjRxgUbdp4AfuyikI=w16383",
    "https://lh3.googleusercontent.com/lYrE4UG67bKTONn4I6A271x9WPVErnVZCTlw54Ud6UWxK0tjiNHI3YT4909lJVraNYvhuHd9Vf5YzkEMRHVKHV8jS5EJz_TS0dpgxclpboJbno4OoZAzbEpRubQu_7yoMgT-vzMh6Zo=w16383",
    "https://lh3.googleusercontent.com/VyrACECIgKKp3GggWt8wqqNNo9QnUemcA3Ku7v8yWlvWZYNHBeZw7_Lc97rQXwA4eXe3qXgD_-mtBiE6fCbI6ZJX0JkrwyhxrUPJxjjcwSe-Yn-f0YrKrJk35l9w8u1PXJF7Ez0lz38=w16383",
    "https://lh5.googleusercontent.com/041Eb-HrJ-5Ypp0cJ-nBHHCzk2s4N2PcU_NJXDN2Yp-Wq4YdSqKF85Avr7DhRP-bAFLe-V2fv724MYoARtBDF5gIxXUEeEoyda0pFDBR5qz8UaWJCOgysKt-hpnmDqshsEODu2kqNjU=w16383",
    "https://lh6.googleusercontent.com/OTnlRTlqN-GwsIFlkJ_yTYDK9rpaQ_bW5xYwlf9-SevUv_3tux_ivxJ5EEqJq7jn5hQ83SRRBWYzJAqGekjIcc2q1a56bmoOpDhl7ahZH9Bjj-H_3I5BLH7Yk8vboetgQ5A6dsHn1TU=w16383"
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      {/* News & Events Section */}
      <section className="mb-12">
        <SectionHeader title="Tin tức - Sự kiện" redirectTo="/news" />
        <div className="grid md:grid-cols-2 gap-8">
          {news.map((item) => (
            <ArticleCard
              key={item.id}
              title={item.title}
              image={item.url}
              alt={item.alt}
            />
          ))}
        </div>
      </section>

      {/* Training News Section */}
      <section className="mb-12">
        <SectionHeader title="Bản tin đào tạo" redirectTo="/training-news" />
        <div className="grid md:grid-cols-2 gap-8">
          {training.map((item) => (
            <ArticleCard
              key={item.id}
              title={item.title}
              image={item.url}
              alt={item.alt}
            />
          ))}
        </div>
      </section>
      {/* One minute skills */}
      <section className="mb-12">
        <SectionHeader
          title="1 Minute Skills"
          redirectTo="/one-minute-skills"
        />
        <div className="flex items-center justify-center h-screen">
          <img
            src="https://lh5.googleusercontent.com/rhVd_QBga0x_59kF472GOpo9mx46yY6zowJC0x1kuw1N_nI5kP7bqXhXYwwra0rxIUPhaav8CuCenNAK2wwV-kxbF54VpUW3EHYOmSIATsShbJdkBp3TLXigs8ksPRqifdJZETZTADw=w1280"
            alt="Not Found"
            className="w-full h-full object-cover object-center"
          />
        </div>
      </section>
      {/*Friday Share*/}
      <section className="mb-12">
        <SectionHeader title="Friday Share" redirectTo="/friday-share" />

        <Carousel className="w-full max-w-4xl mx-auto">
          <CarouselContent>
            {fridayShare.map((src, idx) => (
              <CarouselItem key={idx}>
                <img
                  src={src}
                  alt={`Friday Share ${idx + 1}`}
                  className="w-full h-full object-cover object-center"
                />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </section>
      {/* UB Highlight */}
      <section className="mb-12">
        <SectionHeader title="UB Highlight" redirectTo="/ub-highlight" />

        <Carousel className="w-full max-w-4xl mx-auto">
          <CarouselContent>
            {ubHighlights.map((src, idx) => (
              <CarouselItem key={idx}>
                <img
                  src={src}
                  alt={`UB Highlights ${idx + 1}`}
                  className="w-full h-full object-cover object-center"
                />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </section>
      {/* Monthly Books */}
      <section className="mb-12">
        <SectionHeader
          title="Sách hay trong tháng"
          redirectTo="/monthly-books"
        />
        <Carousel className="w-full max-w-4xl mx-auto">
          <CarouselContent>
            {monthlyBooks.map((src, idx) => (
              <CarouselItem key={idx}>
                <img
                  src={src}
                  alt={`Montly Books ${idx + 1}`}
                  className="w-full h-full object-cover object-center"
                />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </section>
    </div>
  );
}
