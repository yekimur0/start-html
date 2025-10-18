
export const listener = () => {
    document.body.addEventListener(('click'), (e) => {
        let target = e.target;
        if (target.classList.contains('tabs__btn')) changeTabPrice(target);
        if (target.classList.contains('information__btn')) changeTabInfo(target);
        if (target.dataset.accordionItem) initAccordion(target);

        function changeTabPrice(target) {
            let currentId = target.dataset.tabBtnPrice;
            let element = document.querySelector(`[data-tab-el-price="${currentId}"]`);
            let activeEl = document.querySelector('.tabs__item.active');

            let activeBtn = document.querySelector('.tabs__btn._is-active');

            if (activeEl) activeEl.classList.remove('active');
            element.classList.add('active');

            if(activeBtn) activeBtn.classList.remove('_is-active');
            target.classList.add('_is-active')

        }

        function changeTabInfo(target) {
            let currentId = target.dataset.tabBtnInfo;
            let element = document.querySelector(`[data-tab-el-info="${currentId}"]`);
            let activeEl = document.querySelector('.information__tab._active');

            let activeBtn = document.querySelector('.information__btn._active');

            if (activeEl) activeEl.classList.remove('_active');
            element.classList.add('_active');

            if(activeBtn) activeBtn.classList.remove('_active');
            target.classList.add('_active')

        }

        function initAccordion(target) {
            const activeEl = document.querySelector('.faq__item--active');
            target.classList.toggle('faq__item--active');

        }
    })
}

listener();