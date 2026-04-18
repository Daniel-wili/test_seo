import { CarouselSize } from "@/components/Carousel";
import Image from "next/image";

export default function Home() {
  return (
    <main className="w-full bg-green-300">
      <section className="w-full">
        <CarouselSize/>
      </section>

      <section className="w-full bg-white p-10">
        <h2 className="text-green-700 text-5xl font-bold text-center">About Us</h2>
        <div className="flex justify-around gap-10 mt-10">
          <div className="w-full">
            <img src="/img_1.webp" alt="image de nous" className="w-full object-cover" />
          </div>
          <div className="w-full">
            <p>
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Eius voluptatem optio dicta nisi, exercitationem in, harum accusamus amet eos architecto voluptas modi 
              repudiandae esse itaque vel sit, asperiores cum inventore. Officia repellat fuga tempore neque mollitia iste facere magnam quasi! Inventore hic delectus architecto 
              excepturi voluptatem. Similique officia molestiae dicta quam tempore, id voluptates quia nam reprehenderit sunt quibusdam provident, nulla in perspiciatis quidem neque 
              dolores ipsum quod. Consequatur cupiditate corporis excepturi facere recusandae quibusdam beatae ab, ex odio quam aliquid, dignissimos doloremque amet? Qui perspiciatis 
              maiores magni ipsum ea voluptates. Expedita ducimus ullam optio sint, eaque, animi consequuntur doloremque quo corrupti modi dignissimos nemo nesciunt ut sit rem incidunt 
              numquam voluptatum aliquid nulla laboriosam culpa quibusdam iure veritatis. At voluptatum laudantium odit ipsum dolor, animi officiis quibusdam voluptas vitae hic ipsa fuga 
              sint nulla culpa corrupti inventore ad nesciunt? Consequuntur qui totam saepe ad facere, minus repellat nihil vitae similique illo placeat rem, porro laborum omnis odit hic 
              necessitatibus laudantium amet nobis quia. Nam, soluta cum distinctio quidem ullam libero sapiente quisquam alias dignissimos corrupti, incidunt et facilis a beatae ea repudiandae 
              similique voluptate error. Quam labore asperiores dolorem vero mollitia possimus? Optio molestiae praesentium voluptatum blanditiis atque iusto accusantium expedita sed recusandae 
              magni, itaque saepe laborum facere doloremque sunt iure magnam adipisci dolorem animi pariatur quos ullam? Maiores porro provident ipsum doloremque optio exercitationem quos officia, 
              suscipit eius ipsam possimus modi. Perferendis earum doloremque doloribus vel nemo quae maiores, molestias temporibus fugiat blanditiis autem minima qui amet, pariatur fugit. Accusantium 
              quae corrupti fuga excepturi animi iusto dolore, illo hic nam provident a nihil, mollitia rem molestias officiis qui quod pariatur minus nobis ipsa! Id maxime alias repellat tenetur doloremque 
              quos placeat ab veritatis quae voluptatibus tempore, eligendi dicta amet delectus saepe minima ipsam commodi laudantium, eveniet ullam. Aut!
            </p>
          </div>
        </div>
      </section>

      <section className="w-full bg-white p-10">
        <h2 className="text-green-700 text-5xl font-bold text-center">About Us</h2>
        <div className="flex flex-row-reverse justify-around gap-10 mt-10">
          <div className="w-full">
            <img src="/img_1.webp" alt="image de nous" className="w-full object-cover" />
          </div>
          <div className="w-full">
            <p>
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Eius voluptatem optio dicta nisi, exercitationem in, harum accusamus amet eos architecto voluptas modi 
              repudiandae esse itaque vel sit, asperiores cum inventore. Officia repellat fuga tempore neque mollitia iste facere magnam quasi! Inventore hic delectus architecto 
              excepturi voluptatem. Similique officia molestiae dicta quam tempore, id voluptates quia nam reprehenderit sunt quibusdam provident, nulla in perspiciatis quidem neque 
              dolores ipsum quod. Consequatur cupiditate corporis excepturi facere recusandae quibusdam beatae ab, ex odio quam aliquid, dignissimos doloremque amet? Qui perspiciatis 
              maiores magni ipsum ea voluptates. Expedita ducimus ullam optio sint, eaque, animi consequuntur doloremque quo corrupti modi dignissimos nemo nesciunt ut sit rem incidunt 
              numquam voluptatum aliquid nulla laboriosam culpa quibusdam iure veritatis. At voluptatum laudantium odit ipsum dolor, animi officiis quibusdam voluptas vitae hic ipsa fuga 
              sint nulla culpa corrupti inventore ad nesciunt? Consequuntur qui totam saepe ad facere, minus repellat nihil vitae similique illo placeat rem, porro laborum omnis odit hic 
              necessitatibus laudantium amet nobis quia. Nam, soluta cum distinctio quidem ullam libero sapiente quisquam alias dignissimos corrupti, incidunt et facilis a beatae ea repudiandae 
              similique voluptate error. Quam labore asperiores dolorem vero mollitia possimus? Optio molestiae praesentium voluptatum blanditiis atque iusto accusantium expedita sed recusandae 
              magni, itaque saepe laborum facere doloremque sunt iure magnam adipisci dolorem animi pariatur quos ullam? Maiores porro provident ipsum doloremque optio exercitationem quos officia, 
              suscipit eius ipsam possimus modi. Perferendis earum doloremque doloribus vel nemo quae maiores, molestias temporibus fugiat blanditiis autem minima qui amet, pariatur fugit. Accusantium 
              quae corrupti fuga excepturi animi iusto dolore, illo hic nam provident a nihil, mollitia rem molestias officiis qui quod pariatur minus nobis ipsa! Id maxime alias repellat tenetur doloremque 
              quos placeat ab veritatis quae voluptatibus tempore, eligendi dicta amet delectus saepe minima ipsam commodi laudantium, eveniet ullam. Aut!
            </p>
          </div>
        </div>
      </section>

      <div className="w-full h-100">
        <img src="/eau.webp" alt="image" className="w-full h-100" />
      </div>
    </main>
  );
}
