import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { useSound } from '../shared/hooks/useSound';
import { useOpenState } from '../shared/hooks/useOpenState';
import { useCopy } from '../shared/hooks/useCopy';

import Eyebrow from '../shared/ui/Text/Eyebrow';
import Button from '../shared/ui/Button/Button';
import { Header } from '../widgets/Header/Header';
import { AnnBar } from '../widgets/AnnBar/AnnBar';
import { Card } from '../widgets/Card/Card';
import { Footer } from '../widgets/Footer/Footer';
import { SoundButton } from '../shared/ui/Button/SoundButton';
import { Modal } from '../shared/ui/Modal/Modal';
import { ModalNav } from '../shared/ui/Modal/ModalNav';
import { Tabs } from '../widgets/Tabs/Tabs';

import { Check, KeyRound, Terminal, Activity, Zap, Send, ShieldAlert, ShieldCheck, X, SendIcon, QrCodeIcon, Car, PhoneIcon, Phone, LucidePhone, PhoneIncoming, Smartphone, Copy, Link, Link2Icon, LinkIcon, Link2, LucideExternalLink, ExternalLink, MenuIcon } from 'lucide-react';

import type { TabType, ModalType } from '../shared/types/standart';

import '../index.css';
import { useGlobalEvents } from '../shared/provider/EventProvider';
import { usePayload } from '../shared/hooks/usePayload';
import { useIsMobile } from '../shared/hooks/useIsMobile';

export const Home = () => {
  const { play } = useSound('/assets/sounds/winner_money.mp3');
  const [activeTab, setActiveTab] = useState<TabType>('telegram');
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const { isCopied, copy } = useCopy();
  const navigate = useNavigate();
  const { isEvent, triggerType, subscribeStep } = useGlobalEvents();
  const isMobile = useIsMobile();

  const { textPayload, passKey } = usePayload();

  const toggleModal = () => {
    if(activeModal === "panel" && isMobile) {
      setActiveModal("default");
    } else {
      setActiveModal(null);
    };
  };

  const closeModal = () => setActiveModal(null);

  useEffect(() => {
    const unsubscribe = subscribeStep((payload) => {
      console.log(`Шаг активирован в ${payload.timestamp}`);
      navigate("/reward");
      play();
    });

    return unsubscribe;
  }, [play, navigate, subscribeStep]);
  
  return (
    <>
      {isMobile && (
        <Modal className='modal modal-panel-mobile' isOpen={activeModal === "panel"} onClose={closeModal}>
          <section className='upp-panel'>
            <div className='flex-row-v3'>
              <div className='flex-row'>
                <h1 className='t-lg'>CipherQuest: <span className='mark-text-accent glow'>500</span></h1>
                <Eyebrow className='browing-data'>
                  <span className='indicator-pulse-default'></span>
                  Активне тестування
                </Eyebrow>
              </div>
              <Button className='btn-icon-muted' onClick={closeModal}>
                <X color='#94A3B8' width="20" height="20"/>
              </Button>
            </div>
            <p className='t-sm t-muted'>Вірусний стрес-тест та інтерактивний шлюз з паролем</p>
          </section>
          <section className='panel-content'>
            <SoundButton className='btn-default' />
            {isEvent && (
              <Button 
                className='btn-black-gradient'
                onClick={() => {
                  play();
                  toggleModal();
                }}
              >
                <span className='btn-content'>
                  <KeyRound className='mark-accent' width="12" height="12" />
                  <span className='t-content'>Ввести Секрет</span>
                </span>
              </Button>
            )}
          </section>
        </Modal>
      )}
        <Modal type='default' isOpen={activeModal === "default"} onClose={closeModal}>
        <div className='block-border-indicator'></div>
        <section className='upp-banner-reward'>
          <article className='upp-banner-reward__get'>
            <div className='block-default-gradient'>
              <KeyRound color='#00E5FF' width="20" height="20" />
            </div>
            <div className='flex-col'>
              <div className='flex-row'>
                <h2 className='t-large-v2'>Модуль спрацьовування секретного пароля</h2>
                <Eyebrow className='mark-accent-v2 bg-primary brow-style-v2 font-display'>
                  TRIGGER: {triggerType.toUpperCase()}
                </Eyebrow>
              </div>
              <p className='t-sm'>CipherQuest: 500 — Вірусний шлюз перевірки пароля (Скоро буде)</p>
            </div>
          </article>
          <article className='upp-banner-reward__block'>
            <Button className='btn-icon-muted' onClick={closeModal}>
              <X className='mark-primary-muted' width="20" height="20"/>
            </Button>
          </article>
        </section>
        <section className='tab-sec'>
          <Tabs className='tabs-con'>
            <Button
              className={`tabs-con__btn ${activeTab === 'telegram' ? 'active' : ''}`}
              onClick={() => setActiveTab('telegram')}
            >
              <SendIcon 
                color={activeTab === 'telegram' && '#FFC107' || undefined} 
                width="16" 
                height="16" 
              />
              <p className='t-sm.mark-yellow'>Інструкція Telegram Bot</p>
            </Button>
            <Button 
              className={`tabs-con__btn ${activeTab === 'qr' ? 'active green' : ''}`}
              onClick={() => setActiveTab('qr')}
            >
              <QrCodeIcon 
                color={activeTab === 'qr' && '#00FF66' || undefined} 
                width="16" 
                height="16"
              />
              <p className='t-sm.green'>QR Code Bot</p>
            </Button>
          </Tabs>
        </section>
        <section className='details-sec'>
          {activeTab === "telegram" && (
           <Card className='details-sec__card'>
             <div className='card_title mb-md'>
               <div>
                <Eyebrow className='mark-yellow-v2 bg-yellow'>
                 Картка необхідних дій
                </Eyebrow>
                <h3 className='t-large mt-sm'>Завантажте скріншот + секретний код у бота Telegram</h3>
                <p className='t-sm-v4 mt-sm'>(Завантажте скріншот екрана та секретний код у наш Telegram бот для реєстрації рекорду)</p>
               </div>
               <div className='block-con-v2'>
                 <Smartphone color='#FFC107' width="32" height="32" />
               </div>
             </div>
             <div className='step-by-step-block mb-md'>
               <div className='step mb-sm'>
                 <p className='mark-blue block-step'>1</p>
                 <span>Зробіть скріншот цього екрану з відкритим секретом</span>
               </div>
               <div className='step mb-sm'>
                 <p className='mark-bg-accent block-step'>2</p>
                 <span>Відкрийте бота <strong className='t-accent'>@induktr_portfolio_bot</strong> у Telegram</span>
               </div>
               <div className='step'>
                 <p className='mark-bg-yellow block-step'>3</p>
                 <span>Надішліть скріншот + скопійований секретний хеш</span>
               </div>
             </div>
             <div className='sub-title-gen-con'>
               <span className='t-sm'>Скопіювати згенерований payload:</span>
               <Button className='btn-copy' onClick={() => copy(textPayload)}>
                 {isCopied ? ( 
                  <>
                    <Check color='#00FF66' width="14" height="14" />
                    <span className='mark-accent'>Скопійовано!</span>
                  </>
                 ) : (
                  <>
                    <Copy color='#00E5FF' width="14" height="14" />
                    <span className='mark-accent'>Копіювати Текст</span>
                  </>
                 )}
               </Button>
             </div>
             <div className='content-proof-data mb-md'>
              <pre className='code-hash-con'>{textPayload}</pre>
             </div>
             <a
               href='https://t.me/induktr_portfolio_bot'
               target='_blank'
               rel='noreferrer'
               className='link-accent-v2'
             >
               <span className='block-link'>
                 <Send color='#fff' width='16' height='16'/>
                 <span>Відкрити Telegram Bot (@induktr_portfolio_bot)</span>
               </span>
               <ExternalLink color='#fff' width='16' height='16' />
             </a>
           </Card>
          )}
          {activeTab === "qr" && (
            <Card className='card-qr'>
              <img loading='lazy' width="200" height="200" src="/assets/images/tg_induktr_portfolio.png" alt="Telegram Bot" />
              <p className='t-lg-v2'>Скануйте для швидкого переходу</p>
              <p className='t-sm'>Telegram Bot: @induktr_portfolio_bot</p>
            </Card>
          )}
        </section>
        <section className='down-bar'>
          <span className='t-sm'>СТАТУС: ВОРОТА АКТИВНІ</span>
          <Button className='btn-muted' onClick={closeModal}>Закрити (Esc)</Button>
        </section>
      </Modal>
      <Header className='clipher-header'>
        <AnnBar className='upp-banner-con'>
          <div className='upp-banner'>
            {isMobile ? (
              <>
                <div className='flex-row'>
                  <span className='mark-accent'>
                    <Terminal width="14" height="14"/>
                    ПЕРЕМОЖЦІ:
                  </span>
                  <span className='mark-sec-muted'>
                    MOBILE_HOOK: TOUCH_GESTURE_MONITOR_ONLINE
                  </span>
                </div>
                <div className='flex-row'>
                  <span className='mark-primary-muted'>
                    <Activity width="14" height="14"/>
                    ЗАТРИМКА:
                    <strong className='mark-accent'>12ms</strong>
                  </span>
                  <span className='mark-primary-muted'>
                    <Zap color='#FFC107' width="14" height="14"/>
                    РІВЕНЬ РОЗПОВСЮДЖЕННЯ:
                    <strong className='mark-yellow'>4.8x/hr</strong>
                  </span>
                </div>
              </>
            ) : (
              <>
                <div className='flex-row'>
                  <span className='indicator-pulse'></span>
                  <span className='mark-accent'>
                    <Terminal width="14" height="14"/>
                    ПЕРЕМОЖЦІ:
                  </span>
                  <span className='mark-sec-muted'>
                    MOBILE_HOOK: TOUCH_GESTURE_MONITOR_ONLINE
                  </span>
                </div>
                <div className='flex-row'>
                  <span className='mark-primary-muted'>
                    <Activity width="14" height="14"/>
                    ЗАТРИМКА:
                    <strong className='mark-accent'>12ms</strong>
                  </span>
                  <span className='block-border'></span>
                  <span className='mark-primary-muted'>
                    <Zap color='#FFC107' width="14" height="14"/>
                    РІВЕНЬ РОЗПОВСЮДЖЕННЯ:
                    <strong className='mark-yellow'>4.8x/hr</strong>
                  </span>
                </div>
              </>
            )}
          </div>
        </AnnBar>
        <div className='relative'>
          <div className='clipher-header__con'>
            <div className='flex-row'>
              {isMobile ? (
              <>
                <div className='con-logo' data-secret-trigger>
                  <div className='con-logo__sym'>
                    <ShieldAlert color='#00E5FF' width="25" height="25" />
                  </div>
                  <div className='block-content'>
                    <Check color='#000' width="10" height="10" />
                  </div>
                </div>
              </>
              ) : (
                <>
                  <div className='con-logo' data-secret-trigger>
                    <div className='con-logo__sym'>
                      <ShieldAlert color='#00E5FF' width="25" height="25" />
                    </div>
                    <div className='block-content'>
                      <Check color='#000' width="10" height="10" />
                    </div>
                  </div>
                  <div className='flex-column'>
                    <div>
                      <div className='flex-row-v2'>
                        <h1 className='t-lg'>CipherQuest: <span className='mark-text-accent glow'>500</span></h1>
                        <Eyebrow className='browing-data'>
                          <span className='indicator-pulse-default'></span>
                          Активне тестування
                        </Eyebrow>
                      </div>
                      <p className='t-sm t-muted'>Вірусний стрес-тест та інтерактивний шлюз з паролем</p>
                    </div>
                  </div>
                </>
              )}
            </div>
            <div className='flex-row'>
              {isMobile ? (
                <Button className='btn-default' onClick={() => setActiveModal('panel')}>
                  <MenuIcon color='#fff'/>
                </Button>
              ) : (
                <>
                  <SoundButton className='btn-default' />
                  {isEvent && (
                    <Button 
                      className='btn-black-gradient'
                      onClick={() => {
                        play();
                        setActiveModal('default');
                      }}
                    >
                      <span className='btn-content'>
                        <KeyRound className='mark-accent' width="12" height="12" />
                        <span className='t-content'>Ввести Секрет</span>
                      </span>
                    </Button>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </Header>
      <main className='gen-container'>
        <section className='hero-content'>
          <article className='flex-column'>
            <Eyebrow className='flex-row mb-md'>
              <span className='mark-accent bg-accent brow-style'><Zap color='#FFC107' width='14' height='14'/>Вірусні ворота місткістю 500 осіб</span>
            </Eyebrow>
            <h1 className='t-gen mb-md'>Інтерактивний Квест Секретного Коду & <span className='mark-cby-gradient'>Вірусний стрес-тест</span></h1>
            <p className='t-sm-v2 mb-md'>Здогадайтесь, яку таємну комбінацію клавіш або жест потрібно виконати, щоб розблокувати секретний passkey та надіслати підтвердження у Telegram бот.</p>
            <a
              href='https://t.me/induktr_portfolio_bot'
              target='_blank'
              rel='noreferrer'
              className='link-accent'
            >
              <Send width='16' height='16'/>
              <span className='mark-text-primary'>Telegram Bot @induktr_portfolio_bot</span>
            </a>
          </article>
          <article className='flex-column'>
            <Card className='card-middle'>
              <div className="card-middle__essence">
                <span className='mark-primary-muted'>ШВИДКИЙ ШЛЯХ</span>
                <span className='mark-active-green'>ОНЛАЙН</span>
              </div>
              <ul className="undered-list-secrets mb-md">
                <li className='flex-row-v3'>
                  <span className='mark-sec-muted font-display'>Клавіатура (Desktop):</span>
                  <span className='mark-accent font-display'>{isEvent ? "Комбінація клавіш CTRL+SHIFT" : "[ СЕКРЕТНИЙ ШОРТКАТ ]"}</span>
                </li>
                <li className='flex-row-v3'>
                  <span className='mark-sec-muted font-display'>Мобільний тригер:</span>
                  <span className='mark-yellow t-sm-v3 font-display'>{isEvent ? "Потрійне натискання на елемент" : "[ СЕКРЕТНИЙ ЖЕСТ ]"}</span>
                </li>
                <li className='flex-row-v3'>
                  <span className='mark-sec-muted font-display'>Статус пароля:</span>
                  <span className='mark-active-green font-display'>{isEvent ? `Розгадано ${passKey}` : "ЗАБЛОКОВАНО_ДО_ВІДГАДКИ"}</span>
                </li>
              </ul>
              <div className='block-note'>
                <span className='mark-primary-muted font-display'>💡 Експериментуйте з натисканням комбінацій клавіш на клавіатурі або серіями швидких тапів на екрані.</span>
              </div>
            </Card>
          </article>
        </section>
      </main>
      <Footer className='clipher-footer'>
        <div className='block-footer'>
          <div className='content-footer-v1'>
            <ShieldCheck color='#00E5FF' width='16' height='16'/>
            <span className='mark-sec-muted font-display'>CipherQuest: 500 —Інформаційна панель «Вірусний стрес-тест»</span>
            <span className='mark-text-muted font-display'>| WCAG AA Відповідає вимогам щодо контрастності</span>
          </div>
          <div className='content-footer-v2'>
            <a
              href='https://t.me/induktr_portfolio_bot'
              target='_blank'
              rel='noreferrer'
              className='link-small-accent'
            >
              <Send color='#0088cc' width='16' height='16'/>
              <span className='mark-primary-muted font-display'>@induktr_portfolio_bot</span>
            </a>
            <span className='block-el'>•</span>
            <span className='mark-primary-muted font-display'>React 19.2.8</span>
          </div>
        </div>
      </Footer>
    </>
  )
}
