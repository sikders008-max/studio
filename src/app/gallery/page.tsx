"use client";

import Image from "next/image"

const galleryImages = [
  { src: "https://scontent.fgau1-2.fna.fbcdn.net/v/t39.30808-6/529854607_1978146893032187_6159856744608610916_n.jpg?_nc_cat=108&ccb=1-7&_nc_sid=127cfc&_nc_ohc=a6s65glZ22wQ7kNvwEf4nNk&_nc_oc=AdneRfhZAChfcBdK981Ae3GtBuaqabjtK4v-DNtePZraZNTWrpAz24g-Ijjj-UCcnIk&_nc_zt=23&_nc_ht=scontent.fgau1-2.fna&_nc_gid=m1nA7M_ZbRpYUmQGfahN7w&oh=00_AfVGrYu-XvjfHcvjvBbpykGlmN06I3sgSXs8SFVIM8hlzQ&oe=689E38B1", alt: "Player serves during a match", hint: "badminton serve" },
  { src: "https://scontent.fgau1-2.fna.fbcdn.net/v/t39.30808-6/529684232_1978146973032179_7202470179395044202_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=127cfc&_nc_ohc=BYk1qHMUdPYQ7kNvwGB6Icn&_nc_oc=AdkbXqbmP949iLspszRqWjgxcttGPM1i5q0Ihha3ztF-z3paCH2rqS7wlHvNhzorGNc&_nc_zt=23&_nc_ht=scontent.fgau1-2.fna&_nc_gid=6-mGdzBi7RnEsfiOfMCJhA&oh=00_AfXlQne2ha3J-Rp_4ljCd58kpEEqULApC0wq6cJHvCbrOQ&oe=689E0FD5", alt: "Team celebrating a win", hint: "badminton team" },
  { src: "https://scontent.fgau1-3.fna.fbcdn.net/v/t39.30808-6/529718890_1978147019698841_6283044540499315704_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=127cfc&_nc_ohc=4t4p9ddvROgQ7kNvwHyUq8W&_nc_oc=Adkw_Cpj5saBzIiXpIiGrBewtQxPMeIu2xs4C66zix8aIqTsz8YhE2lBQUi8Qw9vFvw&_nc_zt=23&_nc_ht=scontent.fgau1-3.fna&_nc_gid=cgU-s9yDXjcglhup0aZYRg&oh=00_AfX74B5A7NyN1vcyE8Ant-fvtUNfmZ73DlPKg4vAgaGlNA&oe=689E25C1", alt: "A dramatic lunge for the shuttlecock", hint: "badminton action" },
  { src: "https://scontent.fgau1-2.fna.fbcdn.net/v/t39.30808-6/529479119_1978147056365504_5513263937236163517_n.jpg?_nc_cat=108&ccb=1-7&_nc_sid=127cfc&_nc_ohc=MogY3Nz6_1AQ7kNvwEEbRJD&_nc_oc=AdlcOKtnYtMq2Sp7zSIs-XmjRQvbUn9zOnzUkl7eDVuJrG-6Vf-QhyjCp4cAItvvLqA&_nc_zt=23&_nc_ht=scontent.fgau1-2.fna&_nc_gid=xettDVrrrC23zd7kcnLo6A&oh=00_AfXSJtItU5hVw0onFPJbPVo967CutEqXbaZI7I2zlAs7Zg&oe=689E1CF8", alt: "Doubles partners in sync", hint: "badminton doubles" },
  { src: "https://scontent.fgau1-5.fna.fbcdn.net/v/t39.30808-6/530226761_1978147266365483_3547063784949078080_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=127cfc&_nc_ohc=bFQjGgR8SwgQ7kNvwE5jgeG&_nc_oc=Adn731Ajm2fkU-3mTgdlvk2oW1fDwTO_bgh8bo0PehjDnMPzLhXjAawozxLIXW_BQbg&_nc_zt=23&_nc_ht=scontent.fgau1-5.fna&_nc_gid=7ybdehfx-rPjRKYQKigHJw&oh=00_AfXn7f67kH-hmGqAXHalAgCjp8UCVxzxfePQf_uSJBEf0A&oe=689E0CD7", alt: "A powerful smash shot", hint: "badminton action" },
  { src: "https://scontent.fgau1-2.fna.fbcdn.net/v/t39.30808-6/524355467_1193378789470574_3052358469694815934_n.jpg?_nc_cat=111&ccb=1-7&_nc_sid=833d8c&_nc_ohc=7cHAHt95dfEQ7kNvwEA5abJ&_nc_oc=Adncmoq66A6r1O7aXAxWMrqkQFcMUB9HSNQpQ8_K-BL6QYC-74kzvPkIoy9YphMwYcY&_nc_zt=23&_nc_ht=scontent.fgau1-2.fna&_nc_gid=jzXbqWzEbNbVFsNfghO_5A&oh=00_AfUc61IAENnZ-C7uSb1WD82_fUp959lU7O-xJMDa4WKt9Q&oe=689E17D8", alt: "Community event", hint: "badminton community" },
  { src: "https://scontent.fgau1-4.fna.fbcdn.net/v/t39.30808-6/488875086_1104341995040921_862006556371160819_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=833d8c&_nc_ohc=VThDzzgMj4EQ7kNvwHM9V6Z&_nc_oc=AdmcR7MaeZrW_m0a9s9_QLjn77Nj_nJZHsX6y7pOlr_-UVdQT7WDpSUy2VbhH6m-_GU&_nc_zt=23&_nc_ht=scontent.fgau1-4.fna&_nc_gid=xI5pV3tbRRinzv9TVTEwsQ&oh=00_AfUr__4wJOzgVI-dNP-D_5L_tKzND00fHpepnWaXYbMBIw&oe=689E0C8A", alt: "Players posing with trophies", hint: "badminton winners" },
  { src: "https://scontent.fgau1-1.fna.fbcdn.net/v/t39.30808-6/489095948_1104338558374598_767872064580096960_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=833d8c&_nc_ohc=O7E0IjZAShwQ7kNvwEzvmmr&_nc_oc=AdmevFrJZz6XNCTyIfAeg-AtY49SqivsQJT3WTmDOiLDh-rNWEzYG7YNEYLBxAMJEbI&_nc_zt=23&_nc_ht=scontent.fgau1-1.fna&_nc_gid=AdQVCQxp6ca2XgnZBzm7tA&oh=00_AfXCS6Vluy37dBfNLOagRy1Pb4fpCpsc6FoX8CMAplw9Ug&oe=689E0F9D", alt: "Group photo of players", hint: "badminton team" },
  { src: "https://scontent.fgau1-3.fna.fbcdn.net/v/t39.30808-6/482206123_1081241780684276_1962961110292386420_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=833d8c&_nc_ohc=yk-oCuJVfl0Q7kNvwErofbp&_nc_oc=AdmKs78W3DZuuWej7c41cknC1gGwO5V44Ox4PE600_VaWM1-d8PG-aRe3CGaMxr0XR4&_nc_zt=23&_nc_ht=scontent.fgau1-3.fna&_nc_gid=s91fKGephu9PsDQzkq-Haw&oh=00_AfWqjMwkLFrrSeUthqyiOac6GyjiVXBX5oTsquWX2O2sSg&oe=689E2A59", alt: "Two players shaking hands", hint: "badminton sportsmanship" },
  { src: "https://scontent.fgau1-4.fna.fbcdn.net/v/t39.30808-6/481989205_1081241880684266_4949965394962114397_n.jpg?_nc_cat=104&ccb=1-7&_nc_sid=833d8c&_nc_ohc=tGsiGJ6WYEYQ7kNvwHqJVAO&_nc_oc=AdmHaAYjnflFli0bzrauq_z5VeTkMQgrXWiW9zclVcNPHQNuDNGlWH6De1nllInfj1s&_nc_zt=23&_nc_ht=scontent.fgau1-4.fna&_nc_gid=mO2pUNFJnpbzn20z_x0SjA&oh=00_AfUXXYQGQcFk4Y4VSNqIFGXh4BClgIYe_-6Hi7hKScN4dw&oe=689E0F09", alt: "Player receiving an award", hint: "badminton award" },
  { src: "https://scontent.fgau1-5.fna.fbcdn.net/v/t39.30808-6/482025462_1081242004017587_8176154126146845923_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=833d8c&_nc_ohc=kmtw7PCRttcQ7kNvwF2uV9G&_nc_oc=Adme0WM1A539PjMkGhA_sZyy-myvWN15TVT5FxKTTwfYRWROrxdW_ZgsIo4OnMPyHIk&_nc_zt=23&_nc_ht=scontent.fgau1-5.fna&_nc_gid=XCYAVyzfP0UmuWuNyAee3g&oh=00_AfWjr-dNsR_3k_ollXtt9cuFTc52TXK2ekbYFIVLR4gDIA&oe=689E04E8", alt: "Player jumping for a shot", hint: "badminton action" },
  { src: "https://scontent.fgau1-1.fna.fbcdn.net/v/t1.6435-9/144892611_105972281521877_476087533804959729_n.jpg?_nc_cat=100&ccb=1-7&_nc_sid=833d8c&_nc_ohc=GgBFewpjAZMQ7kNvwGspBp6&_nc_oc=Adk0cxYdCXvRUmlO8vNptkxHrw9h8gw8E0T6XF18QWIeKrKncoEU87leOYztG9szQHQ&_nc_zt=23&_nc_ht=scontent.fgau1-1.fna&_nc_gid=cjil2OJfz-W6JqVLqeujog&oh=00_AfUxVRDtWuuUOu52NUHMShsqWNmEumDKTkvPoOkYWYZI1w&oe=68BFCA04", alt: "Group photo of association members", hint: "badminton team" },
  { src: "https://scontent.fgau1-5.fna.fbcdn.net/v/t51.75761-15/482504710_18376130287191685_2724480888609086198_n.jpg?stp=dst-jpg_tt6&_nc_cat=106&ccb=1-7&_nc_sid=127cfc&_nc_ohc=nZT_8eQTxf4Q7kNvwFiR3Rj&_nc_oc=Adlqw6vfKEKNqT3AoI6za4hiWzD8nW7NZ4Mb-ACAziC8o87v8aU4MqyKNDsX7dqMYuQ&_nc_zt=23&_nc_ht=scontent.fgau1-5.fna&_nc_gid=UVxaXEwp2m3dxs762evkZw&oh=00_AfVXda7eTGOHT4lZDmETTUWuC0UDS2B0nyfet13iALAa4Q&oe=689E1971", alt: "Badminton players posing", hint: "badminton players" },
  { src: "https://scontent.fgau1-5.fna.fbcdn.net/v/t51.75761-15/474582079_18370687243191685_600431266856158296_n.jpg?stp=dst-jpg_tt6&_nc_cat=105&ccb=1-7&_nc_sid=127cfc&_nc_ohc=5ttQWEawLnsQ7kNvwHpioRU&_nc_oc=AdlWWFckzSCGsOCyBeoc2HxRRrwKIhypmoR-wcpv_pvk81UrC8_vEXNvJq11ECS9mrE&_nc_zt=23&_nc_ht=scontent.fgau1-5.fna&_nc_gid=cr0hgjLMkIEhQZFzXx5sfg&oh=00_AfXcUzOL7XGDX9WISKTGd4yl8LL8aEzgOiIn3WsgyvJkFg&oe=689E3872", alt: "Players on court", hint: "badminton players" },
  { src: "https://scontent.fgau1-2.fna.fbcdn.net/v/t39.30808-6/517395787_24279144671722274_5993338163141258404_n.jpg?_nc_cat=111&ccb=1-7&_nc_sid=833d8c&_nc_ohc=3sAOpn9Im4UQ7kNvwEZ276t&_nc_oc=AdnE1PTW1YtEz0rzceKCMJPyr0NbaWM8W-iacG869AMGoJJe88Mx3yDzZ1872b-o5vA&_nc_zt=23&_nc_ht=scontent.fgau1-2.fna&_nc_gid=rr1jO4W362ym0xmIH9C-xA&oh=00_AfWsrORKtBpr-Us5NICJGCxGNeqpq25S1jNnPOhizZZBDA&oe=689E1224", alt: "Player in action", hint: "badminton action" },
  { src: "https://scontent.fgau1-4.fna.fbcdn.net/v/t39.30808-6/506202381_24115031148133628_8392323696586913500_n.jpg?_nc_cat=104&ccb=1-7&_nc_sid=833d8c&_nc_ohc=D2-BiiCMbhoQ7kNvwFXrzuh&_nc_oc=Adm_Gx3TPGWWE4RKvmpbHwtm47woNZFawUiuvUMP9jN8loDf78G-CG9gKoNhwGbT-cI&_nc_zt=23&_nc_ht=scontent.fgau1-4.fna&_nc_gid=rs8TckJK-QAM-PXpUkCLRg&oh=00_AfVW-mH9Ng4aCRXj_26gH1NBod0cJQ6CJ8OgHLq5xBD9rw&oe=689E2B91", alt: "Players on court", hint: "badminton players" },
  { src: "https://scontent.fgau1-5.fna.fbcdn.net/v/t39.30808-6/504825716_24078564778446932_1817926241187916109_n.jpg?_nc_cat=103&ccb=1-7&_nc_sid=833d8c&_nc_ohc=Yju9p5GjM4EQ7kNvwEpyfzT&_nc_oc=AdkoV2BtEMdm7hFvbx4TQJggB70vPAXs92GETenqsneVlQSWjsSdPNcKj-R8G7sbeGg&_nc_zt=23&_nc_ht=scontent.fgau1-5.fna&_nc_gid=k2HO_kTTdcAKcHgVgZB6Qg&oh=00_AfV9ow4doOrxSGP1wM6zPqwdMJzF7yevJuSpQoipTwh0Mw&oe=689E1EB7", alt: "Players posing for a photo", hint: "badminton players" },
  { src: "https://placehold.co/500x550.png", alt: "Junior players in a training session", hint: "badminton coaching" },
  { src: "https://placehold.co/500x650.png", alt: "Audience watching a final match", hint: "badminton tournament" },
  { src: "https://placehold.co/500x850.png", alt: "A player posing with a trophy", hint: "badminton winner" },
  { src: "https://placehold.co/500x450.png", alt: "Close-up of badminton rackets", hint: "badminton equipment" },
  { src: "https://placehold.co/500x900.png", alt: "High-angle shot of a badminton court", hint: "badminton court" },
  { src: "https://placehold.co/500x600.png", alt: "A focused player waiting for a serve", hint: "badminton player" },
  { src: "https://placehold.co/500x700.png", alt: "A friendly match between members", hint: "badminton community" },
];

export default function GalleryPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <header className="text-center mb-16">
        <h1 className="section-title">Event Gallery</h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
          A glimpse into the action, community, and memorable moments from our events.
        </p>
      </header>
      
      <div className="masonry-grid">
        {galleryImages.map((image, index) => (
          <div key={index} className="masonry-item group relative overflow-hidden rounded-lg shadow-lg">
            <Image
              src={image.src}
              alt={image.alt}
              width={500}
              height={700}
              className="w-full h-auto object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
              data-ai-hint={image.hint}
            />
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <p className="absolute bottom-0 left-0 p-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-sm">
                {image.alt}
            </p>
          </div>
        ))}
      </div>

      <style jsx>{`
        .masonry-grid {
          column-count: 1;
          column-gap: 1.5rem;
        }
        @media (min-width: 640px) {
          .masonry-grid {
            column-count: 2;
          }
        }
        @media (min-width: 1024px) {
          .masonry-grid {
            column-count: 3;
          }
        }
        @media (min-width: 1280px) {
          .masonry-grid {
            column-count: 4;
          }
        }
        .masonry-item {
          display: inline-block;
          margin-bottom: 1.5rem;
          width: 100%;
        }
      `}</style>
    </div>
  )
}
