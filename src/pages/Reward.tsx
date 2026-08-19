import { useState } from 'react';
import { Modal } from '../shared/ui/Modal/Modal';

import { Check, Copy, ExternalLink, KeyRound, QrCodeIcon, Send, SendIcon, Smartphone, X } from 'lucide-react';
import Eyebrow from '../shared/ui/Text/Eyebrow';
import Button from '../shared/ui/Button/Button';

import '../index.css';
import { Tabs } from '../widgets/Tabs/Tabs';
import { Card } from '../widgets/Card/Card';
import { useCopy } from '../shared/hooks/useCopy';
import type { TabType } from '../shared/types/standart';
import { usePayload } from '../shared/hooks/usePayload';
import { useNavigate } from 'react-router';

export const Reward = () => {
  const { textPayload, triggerType } = usePayload();
  const [activeTab, setActiveTab] = useState<TabType>('telegram');
  const { isCopied, copy } = useCopy();
  const navigate = useNavigate();

  const handleNavHome = () => navigate("/");

  return (
    <>
      <Modal type="default" isOpen={true}>
        <Button className='close-modal-trigger' onClick={handleNavHome}>
          <X color='#ffff' width="35" height="35"/>
        </Button>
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
            <Button className='btn-icon-muted' onClick={handleNavHome}>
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
                color={activeTab === 'telegram' ? '#FFC107' : '#94A3B8'} 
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
                color={activeTab === 'qr' ? '#00FF66' : '#94A3B8'} 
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
          <Button className='btn-muted' onClick={handleNavHome}>Минула сторінка</Button>
        </section>
      </Modal>
    </>
  )
}
