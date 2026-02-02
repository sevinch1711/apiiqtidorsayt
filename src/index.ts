export default {
  register() {},

  async bootstrap({ strapi }: { strapi: any }) {
    console.log('🚀 Majburiy yuklash boshlandi...');

    const dataToSeed = [
      {
        uid: 'api::iqtidorli-bolim.iqtidorli-bolim',
        name: 'Iqtidorli Bo\'lim',
        payload: {
          vazifa: "Iqtidorli yoshlarni aniqlash va ularni davlat stipendiyalariga tayyorlash.",
          matn: [{ type: 'paragraph', children: [{ type: 'text', text: "Akademiyaning iqtidorli talabalar markazi faoliyati." }] }]
        }
      },
      {
        uid: 'api::ilmiy-bolim.ilmiy-bolim',
        name: 'Ilmiy Bo\'lim',
        payload: {
          vazifa: "Ilmiy tadqiqotlar, xalqaro konferensiyalar va nashrlarni muvofiqlashtirish.",
          matn: [{ type: 'paragraph', children: [{ type: 'text', text: "Akademiyaning ilmiy salohiyatini oshirish bo'limi." }] }]
        }
      }
    ];

    for (const item of dataToSeed) {
      try {
        // Avvalgi bo'sh yoki xato qatorlarni hisobga olmaslik uchun yangi entry yaratamiz
        const created = await strapi.entityService.create(item.uid, {
          data: {
            ...item.payload,
            publishedAt: new Date(),
          },
        });
        
        if (created) {
          console.log(`✅ ${item.name} uchun yangi ma'lumot qo'shildi! ID: ${created.id}`);
        }
      } catch (err: any) {
        console.log(`❌ ${item.name}da xato: ${err.message}`);
      }
    }

    console.log('🏁 Jarayon yakunlandi. Admin panelni yangilang (F5).');
  },
};