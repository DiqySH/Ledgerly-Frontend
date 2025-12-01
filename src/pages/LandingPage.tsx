import dollarImg from "@/assets/dolar.png";
import { useAuth } from "@/context/auth";

const LandingPage = () => {
  const { user } = useAuth();
  console.log(user);
  return (
    <>
      <div className="w-full min-h-screen flex flex-col items-center justify-center max-w-300 mx-auto">
        <h1 className="text-8xl text-[#3E3E3]">Ledgerly</h1>
      </div>
      <div className="w-full bg-[#E8E9C9] max-w-300 mx-auto">
        <div className="flex w-full gap-12 relative">
          <img
            src={dollarImg}
            alt=""
            className="max-w-[400px] h-fit sticky top-15"
          />
          <div className="flex-1/2 w-full flex flex-col gap-2">
            <h2 className="text-4xl font-bold">Control your money</h2>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusamus
              temporibus magni soluta, ducimus repudiandae, modi omnis ad
              aperiam, sequi incidunt quaerat repellat dolorum. Nisi natus
              quibusdam beatae quae, pariatur nesciunt impedit! Autem quas
              temporibus accusamus sapiente aliquid velit repudiandae
              reprehenderit obcaecati dolorum nemo non, maiores enim aperiam
              consectetur sit, sed qui nihil eum delectus reiciendis nisi
              voluptas. Sed, incidunt ducimus cumque voluptates architecto
              deleniti. Id incidunt temporibus quibusdam voluptate consectetur
              rerum sapiente veniam quos aperiam, esse beatae totam. Accusamus
              quas similique dolorem ex, ab cum rerum odio excepturi architecto,
              dolor officiis sed quibusdam enim mollitia ipsam quidem. Nemo,
              facilis enim corporis blanditiis officiis tempora repellat
              recusandae in, odio impedit similique. Odio ex quos a consequuntur
              reiciendis dignissimos iure quidem nihil eveniet vitae, maiores
              corrupti eaque inventore pariatur similique? Doloremque obcaecati
              tempore rem excepturi assumenda et soluta illo quasi, nostrum,
              accusantium odit? Itaque beatae ipsa fugit animi temporibus minus
              alias similique atque debitis. Nobis repellat minima ipsum nihil
              iusto sint, quo ullam sunt officia nisi doloremque animi quas
              asperiores voluptates enim cum sapiente quae error sit earum at
              dicta. Quos rem in, dolorum molestiae vitae tempora aliquam
              accusamus odit officiis porro laudantium quaerat sit debitis a
              veniam quibusdam illo dignissimos vero. Officiis sint doloremque
              modi, quasi eius expedita autem minima, non commodi perferendis
              cupiditate tempore rem maiores animi dolor atque nemo error
              exercitationem dolore. Architecto itaque eos illum repellendus
              dolores maiores magni nostrum repudiandae cum, id unde doloremque
              tenetur. Dicta minus eos, quos nam dolorem, fugit totam esse omnis
              accusantium ad tempore ipsam facilis ea incidunt, nihil libero!
              Labore, veritatis suscipit sequi ipsum rerum veniam explicabo et.
              Totam porro sed magni necessitatibus pariatur, fuga, quisquam qui
              id vitae voluptatum temporibus earum illum accusantium atque!
              Deserunt, libero molestias provident ducimus ipsam enim officiis
              doloremque ratione corrupti, et dolores deleniti nam iusto eum
              delectus asperiores reprehenderit temporibus vitae. Odio, nam,
              iure amet saepe qui cupiditate sequi ratione totam vitae sunt odit
              voluptatibus fuga, voluptatem perferendis veniam optio quo culpa
              inventore soluta accusantium distinctio nesciunt at numquam. Ab
              nobis obcaecati id. Quam dignissimos consequatur esse voluptate
              molestias ducimus in maiores cupiditate. Est quam tempore magni
              pariatur aliquid dicta dignissimos odio atque! Cupiditate quis
              molestias vel repellendus commodi. Praesentium, fugiat fuga. Eos,
              tenetur rem provident exercitationem labore deserunt repellat
              ullam illum eaque, aut aspernatur eveniet earum enim nostrum. Quam
              cumque odio voluptatibus cupiditate illum praesentium atque sit
              eligendi, iste, placeat animi inventore dolorem reiciendis
              perferendis!
            </p>
          </div>
        </div>
      </div>
      <div className="w-full min-h-screen max-w-300 mx-auto"></div>
    </>
  );
};

export default LandingPage;
