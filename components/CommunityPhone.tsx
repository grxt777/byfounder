import { Bell, Chat, Search, Send, Video } from "./Icons";
import Logo from "./Logo";

// A made-up chat on a tilted phone. The people do not exist (generated photos), so there are no
// member counts here until there are members to count.
const FACES = ["leo", "nina", "max", "ava"];
const Face = ({ i }: { i: number }) => <img className="face" src={`/community/${FACES[i]}.jpg`} alt="" width={32} height={32} loading="lazy" decoding="async" />;
const fl = (i: number) => ({ ["--i" as string]: i });

export type ChatCopy = {
  title: string; people: string[]; first: string; reply: string; third: string;
  page: string; plan: string; per: string; trial: string; pageCta: string;
  live: string; event: string; join: string; write: string; pin: string;
};

export default function CommunityPhone({ t }: { t: ChatCopy }) {
  return (
    <div className="scene" aria-hidden="true">
      <div className="phone">
        <i className="key k1" /><i className="key k2" />
        <div className="scr">
          <div className="ios"><b>9:41</b><i /><span>
            <svg width="16" height="11" viewBox="0 0 16 11" fill="currentColor"><rect y="7" width="3" height="4" rx="1" /><rect x="4.3" y="5" width="3" height="6" rx="1" /><rect x="8.6" y="2.5" width="3" height="8.5" rx="1" /><rect x="13" width="3" height="11" rx="1" /></svg>
            <svg width="22" height="11" viewBox="0 0 22 11"><rect x=".5" y=".5" width="18" height="10" rx="3" fill="none" stroke="currentColor" opacity=".45" /><rect x="2" y="2" width="15" height="7" rx="1.7" fill="currentColor" /><rect x="20" y="3.5" width="1.6" height="4" rx=".8" fill="currentColor" opacity=".5" /></svg>
          </span></div>
          <div className="chat-h">
            <svg width="9" height="15" viewBox="0 0 9 15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7.5 1.5 1.5 7.5l6 6" /></svg>
            <Logo size={25} />
            <b>{t.title}<i /></b>
            <Search size={15} /><Bell size={15} />
          </div>
          <div className="talk">
            <div className="say">
              <Face i={0} />
              <div>
                <b>{t.people[0]}<small>18:02</small></b><p>{t.first}</p>
                <div className="lp">
                  <b>{t.page}</b>
                  <div><span><small>{t.plan}</small><strong>$19<em>{t.per}</em></strong></span><u>{t.trial}</u></div>
                  <i>{t.pageCta}</i>
                </div>
                <span className="rx"><i>🔥 3</i><i>👍 2</i><i><Chat size={11} /> 2</i></span>
              </div>
            </div>
            <div className="say"><Face i={1} /><div><b>{t.people[1]}<small>18:04</small></b><p>{t.reply}</p></div></div>
            <div className="say"><Face i={2} /><div><b>{t.people[2]}<small>18:06</small></b><p>{t.third}</p></div></div>
          </div>
          <div className="wr"><span>{t.write}</span><i><Send size={15} /></i></div>
          <i className="bar-h" />
        </div>
        <div className="room fl" style={fl(1)}>
          <span className="ic"><Video size={19} /></span>
          <div><small>{t.live}</small><b>{t.event}</b><div><span className="grp">{t.people.map((p, i) => <Face key={p} i={i} />)}</span><em>{t.join}</em></div></div>
        </div>
      </div>
      <span className="pin fl" style={fl(0)}><i>⚡</i>{t.pin}</span>
    </div>
  );
}
