import Image from "next/image";
import mywalletShot from "../../public/assets/mywallet-app-screenshot.png";
import type { Project } from "@/lib/projects";
import styles from "./MyWalletMockup.module.css";

export default function MyWalletMockup({
  palette,
  coverImage,
  compact,
  priority,
}: {
  palette: Project["palette"];
  coverImage?: string;
  compact?: boolean;
  priority?: boolean;
}) {
  if (coverImage) {
    return (
      <div className={`${styles.shotWrap} ${compact ? styles.shotWrapCompact : ""}`}>
        <Image
          src={mywalletShot}
          alt="MyWallet app dashboard screenshot"
          className={styles.shotImg}
          sizes="(max-width: 720px) 150px, 260px"
          fetchPriority={(priority ?? !compact) ? "high" : undefined}
          loading={(priority ?? !compact) ? "eager" : undefined}
        />
      </div>
    );
  }

  return (
    <div className={`${styles.phone} ${compact ? styles.compact : ""}`}>
      <div className={styles.notch} />
      <div className={styles.screen} style={{ background: `linear-gradient(180deg, ${palette.primary}33, #d9ecd6)` }}>
        <div className={styles.topBar}>
          <span className={styles.greeting}>👋 Hi, Nafis!</span>
          <span className={styles.gear}>⚙</span>
        </div>

        <div className={styles.balanceCard}>
          <div>
            <div className={styles.balanceLabel}>💰 Total Saldo</div>
            <div className={styles.balanceValue}>Rp324.634</div>
            <div className={styles.balanceLink} style={{ color: palette.quaternary }}>
              Tekan untuk Riwayat
            </div>
          </div>
          <div className={styles.balanceActions} style={{ background: palette.primary }}>
            <span>⇄</span>
            <span>↑</span>
            <span>+</span>
          </div>
        </div>

        <div className={styles.walletGrid}>
          <WalletTile area="gopay" name="gopay" dotColor="#00AAE4" balance="Rp89.012" secondary={palette.secondary} />
          <PromoTile />
          <WalletTile area="shopee" name="ShopeePay" dotColor="#EE4D2D" balance="Rp12.300" secondary={palette.secondary} />
          <WalletTile area="ovo" name="OVO" dotColor="#4C3494" balance="Rp12.300" secondary={palette.secondary} />
          <AddTile primary={palette.primary} />
        </div>

        <div className={styles.navBar}>
          <span className={styles.navActive} style={{ color: palette.primary }}>
            ⌂
          </span>
          <span>⇄</span>
          <span className={styles.navFab} style={{ background: palette.quaternary }}>
            +
          </span>
          <span>▦</span>
          <span className={styles.navNotif}>◔</span>
        </div>
      </div>
    </div>
  );
}

function WalletTile({
  area,
  name,
  dotColor,
  balance,
  secondary,
}: {
  area: string;
  name: string;
  dotColor: string;
  balance: string;
  secondary: string;
}) {
  return (
    <div className={styles.walletTile} style={{ gridArea: area }}>
      <div className={styles.walletHead}>
        <span className={styles.walletDot} style={{ background: dotColor }} />
        <span className={styles.walletName}>{name}</span>
        <span className={styles.walletMenu}>⋮</span>
      </div>
      <div className={styles.walletBalance}>{balance}</div>
      <div className={styles.walletActions}>
        <span style={{ background: secondary }}>⇄</span>
        <span style={{ background: secondary }}>+</span>
        <span style={{ background: secondary }}>↑</span>
        <span style={{ background: secondary }}>↺</span>
      </div>
    </div>
  );
}

function PromoTile() {
  return (
    <div className={styles.promoTile} style={{ gridArea: "promo" }}>
      <span className={styles.promoEmoji}>💸</span>
      <div className={styles.promoText}>Ingin Hemat? Yuk ikuti tips ini!</div>
      <div className={styles.promoDots}>
        <span className={styles.dotActive} />
        <span />
        <span />
      </div>
    </div>
  );
}

function AddTile({ primary }: { primary: string }) {
  return (
    <div
      className={styles.addTile}
      style={{ borderColor: primary, color: primary, gridArea: "add" }}
    >
      <span>+</span>
      Tambah Layanan
    </div>
  );
}
