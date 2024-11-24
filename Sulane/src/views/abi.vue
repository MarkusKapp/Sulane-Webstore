<template>
  <section class="more_info">
    <div class="feature">
      <div class="content">
        <p class="titled name">Stella Kangur</p>
        <p class="titled">Maria is a dedicated IT student at TalTech with a strong background in both IT and
          healthcare. With hands-on experience in product ownership and quality assurance within the electronic medical
          records sector, she combines technical expertise with an understanding of healthcare workflows. Maria is
          currently expanding her skills in software development, data analysis, and machine learning, and is
          enthusiastic about using technology to improve patient care and streamline medical processes. Known for her
          curiosity, precision, and teamwork, Maria is passionate about learning new technologies and driving innovation
          in digital health solutions. In her free time she builds killer drones. Lorem ipsum dolor sit amet,
          consectetur adipiscing elit, sed do eiusmod tempor incididunt</p>
      </div>
      <img src="../assets/stellongero.jpeg" alt="Semu">
    </div>
    <div class="feature left">
      <div class="content">
        <p class="titled name">Markus Käpp</p>
        <p class="titled">Markus is a first year IT student experienced in eating 5 mcdonalds cheeseburgers in under 7
          minutes. He likes to make websites and coming up with the worst color combinations possible. Mr Käpp takes
          pride in his work and tries to make his projects as easy as possible to navigate making sure there's no extra
          buttons or even a page to pay. The payment comes from your credit card automatically when you think about it
          or look at the cart icon. It will revolutionize e-commerce. For legal reasons i have to infrom you this
          feature is under investigation by the government due to peoples cats looking at the bright cart logo.</p>
      </div>
      <img src="../assets/MARKUS.jpg" alt="Semu">
    </div>
    <div class="feature">
      <div class="content">
        <p class="titled name">Kert Kaarel Veskus</p>
        <p class="titled">Kert is a first year computer science student at TalTech experienced in eating 7,5 Hesburger cheeseburgers in over 40 minutes, with a strong interest in developing
          foundational skills across various IT disciplines. Currently focused on building a solid technical base, Kert
          is eager to explore specialized areas within computer science through coursework, projects, and hands-on
          experience. Passionate about both learning and contributing, Kert is actively involved in university tech
          events and enjoys collaborating with peers to deepen their knowledge and practical skills in the field.
        </p>
      </div>
      <img src="../assets/KERT.jpg" alt="Semu">
    </div>
  </section>
</template>


<style scoped>
  .more_info {
    caret-color: transparent;
    display: flex;
    align-items: space-around;
    flex-direction: column;
  }
  .feature {
    display: flex;
    flex-direction: row;
    padding: 3rem;
  }
  .left {
    flex-direction: row-reverse;
  }
  @media (max-width: 800px) {
    .feature {
      flex-direction: column-reverse;
    }
    .feature .left {
      flex-direction: column-reverse;
    }
  }
  p {
    caret-color: transparent;
    color: #F0F0F0;
    font-size: 1.7rem;
    margin-right: 3rem;
    margin-left: 3rem;
  }
  .more_info img {
    width: 20rem;
    height: 30rem;
    object-fit: cover;
  }
  .more_info .title {
    font-weight: bold;
    font-size: 1.25rem;
  }
  .name {
    font-weight: bold;
  }
  .feature :hover {
    background-color: #0a0a11;
    border-radius: 10px;
    transition: 0.4s;
  }
</style>