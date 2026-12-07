import React, { useState, useRef } from 'react';
import {
  Wallet,
  ArrowRightLeft,
  PiggyBank,
  Landmark,
  Users,
  ShieldCheck,
  QrCode,
  Building2,
  Smartphone,
  Zap,
  Droplets,
  Wifi,
  RefreshCw,
  CheckCircle2,
  Plus,
  ArrowUpRight,
  ArrowDownLeft,
  ChevronRight,
  Award,
  TrendingUp,
  Lock,
  Sparkles,
  Sliders,
  X,
} from 'lucide-react';

// --- COMPONENTE BOTÓN DESLIZANTE (SLIDE-TO-CONFIRM) ---
function SlideToConfirm({
  onConfirm,
  label = 'Desliza para confirmar',
  disabled = false,
}) {
  const [sliderX, setSliderX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const trackRef = useRef(null);

  const handleMove = (clientX) => {
    if (!dragging || confirmed || disabled || !trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const maxW = rect.width - 52;
    const pos = Math.max(0, Math.min(clientX - rect.left - 24, maxW));
    setSliderX(pos);
    if (pos >= maxW * 0.92) {
      setSliderX(maxW);
      setDragging(false);
      setConfirmed(true);
      setTimeout(() => {
        onConfirm();
        setTimeout(() => {
          setConfirmed(false);
          setSliderX(0);
        }, 600);
      }, 250);
    }
  };

  const handleEnd = () => {
    if (!confirmed) {
      setDragging(false);
      setSliderX(0);
    }
  };

  return (
    <div
      ref={trackRef}
      onMouseMove={(e) => handleMove(e.clientX)}
      onMouseUp={handleEnd}
      onMouseLeave={handleEnd}
      onTouchMove={(e) => handleMove(e.touches[0].clientX)}
      onTouchEnd={handleEnd}
      className={`relative h-13 rounded-full select-none overflow-hidden border transition-all ${
        disabled
          ? 'bg-purple-100/60 border-purple-200 opacity-50 cursor-not-allowed'
          : confirmed
          ? 'bg-emerald-500 border-emerald-600'
          : 'bg-purple-100 border-purple-300 shadow-inner'
      }`}
      style={{ height: '52px' }}
    >
      <div
        className="absolute inset-y-0 left-0 bg-gradient-to-r from-purple-600 to-fuchsia-600 transition-all duration-75"
        style={{ width: confirmed ? '100%' : `${sliderX + 26}px` }}
      />
      <div className="relative z-10 flex items-center justify-center h-full text-sm font-semibold pointer-events-none">
        <span
          className={
            confirmed || sliderX > 80 ? 'text-white' : 'text-purple-800'
          }
        >
          {confirmed ? '¡Operación Confirmada!' : label}
        </span>
      </div>
      {!confirmed && (
        <div
          onMouseDown={() => !disabled && setDragging(true)}
          onTouchStart={() => !disabled && setDragging(true)}
          style={{ transform: `translateX(${sliderX}px)` }}
          className="absolute top-1 left-1 z-20 w-11 h-11 rounded-full bg-white shadow-md flex items-center justify-center text-purple-700 cursor-grab active:cursor-grabbing"
        >
          <ChevronRight className="w-6 h-6" />
        </div>
      )}
    </div>
  );
}

// --- DATOS INICIALES ---
const INITIAL_SOCIOS = [
  {
    id: 's1',
    codigo: 'SMQ-1001',
    nombre: 'Mateo Quispe',
    ciudad: 'La Paz',
    saldoBs: 4850.0,
    saldoUsdt: 320.5,
    aporteBs: 1500.0,
  },
  {
    id: 's2',
    codigo: 'SMQ-1002',
    nombre: 'Valeria Mamani',
    ciudad: 'Santa Cruz',
    saldoBs: 8200.0,
    saldoUsdt: 610.0,
    aporteBs: 3000.0,
  },
  {
    id: 's3',
    codigo: 'SMQ-1003',
    nombre: 'Carlos Rojas',
    ciudad: 'Cochabamba',
    saldoBs: 2950.0,
    saldoUsdt: 150.0,
    aporteBs: 1000.0,
  },
];

const INITIAL_CREDITOS = [
  {
    id: 'c1',
    socioId: 's2',
    socioNombre: 'Valeria Mamani',
    modalidad: 'cooperativa',
    montoBs: 6000,
    tasa: 11.0,
    comisionAdmin: 0,
    plazoMeses: 24,
    cuotaBs: 279.65,
    detalle: 'Equipamiento taller textil',
    estado: 'activo',
  },
  {
    id: 'c2',
    socioId: 's3',
    socioNombre: 'Carlos Rojas',
    modalidad: 'emprendedor_p2p',
    montoBs: 2500,
    tasa: 8.5,
    comisionAdmin: 1.5,
    plazoMeses: 12,
    cuotaBs: 218.05,
    detalle: 'Capital operativo cafetería móvil',
    estado: 'pendiente',
  },
];

const INITIAL_PASANAKUS = [
  {
    id: 'p1',
    nombre: 'Pasanaku Emprendedores La Paz',
    moneda: 'Bs',
    cuota: 500,
    maxIntegrantes: 4,
    rondaActual: 1,
    beneficiarioTurno: 'Valeria Mamani',
    participantes: [
      { socioId: 's1', nombre: 'Mateo Quispe', turno: 2, pagado: true },
      { socioId: 's2', nombre: 'Valeria Mamani', turno: 1, pagado: true },
      { socioId: 's3', nombre: 'Carlos Rojas', turno: 3, pagado: false },
    ],
  },
  {
    id: 'p2',
    nombre: 'Ahorro Tech USDT',
    moneda: 'USDT',
    cuota: 50,
    maxIntegrantes: 3,
    rondaActual: 1,
    beneficiarioTurno: 'Mateo Quispe',
    participantes: [
      { socioId: 's1', nombre: 'Mateo Quispe', turno: 1, pagado: true },
      { socioId: 's2', nombre: 'Valeria Mamani', turno: 2, pagado: false },
    ],
  },
];

const BANCOS_BOLIVIA = [
  'Banco Unión S.A.',
  'Banco Nacional de Bolivia (BNB)',
  'Banco Mercantil Santa Cruz',
  'Banco Bisa S.A.',
  'Banco de Crédito de Bolivia (BCP)',
  'Banco Económico',
  'Banco Ganadero',
  'Banco Sol',
];

export default function App() {
  const [rol, setRol] = useState('socio'); // 'socio' | 'admin'
  const [activeSocioId, setActiveSocioId] = useState('s1');
  const [tab, setTab] = useState('billetera');

  const [tcCompra, setTcCompra] = useState(6.96);
  const [tcVenta, setTcVenta] = useState(6.98);
  const [socios, setSocios] = useState(INITIAL_SOCIOS);
  const [creditos, setCreditos] = useState(INITIAL_CREDITOS);
  const [pasanakus, setPasanakus] = useState(INITIAL_PASANAKUS);
  const [movimientos, setMovimientos] = useState([
    {
      id: 'm1',
      socioId: 's1',
      tipo: 'Aporte Social',
      monto: '+ Bs 500.00',
      fecha: 'Hoy, 10:15',
      positivo: true,
    },
    {
      id: 'm2',
      socioId: 's1',
      tipo: 'Conversión Bs → USDT',
      monto: '+ 50.00 USDT',
      fecha: 'Ayer, 18:40',
      positivo: true,
    },
    {
      id: 'm3',
      socioId: 's1',
      tipo: 'Pago Servicio DELAPAZ',
      monto: '- Bs 142.50',
      fecha: '03 Dic',
      positivo: false,
    },
  ]);

  const [toast, setToast] = useState(null);
  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  // Modales rápidos de cuenta
  const [modalDeposito, setModalDeposito] = useState(null); // 'Bs' | 'USDT' | null
  const [montoDeposito, setMontoDeposito] = useState('');
  const [modalTransferir, setModalTransferir] = useState(null); // 'Bs' | 'USDT' | null
  const [destinoSocioId, setDestinoSocioId] = useState('s2');
  const [montoTransf, setMontoTransf] = useState('');

  // Conversor
  const [convDir, setConvDir] = useState('BS_TO_USDT');
  const [convMonto, setConvMonto] = useState('');

  // Aporte social
  const [nuevoAporte, setNuevoAporte] = useState('');

  // QR & Bancos
  const [qrTab, setQrTab] = useState('pagar'); // 'pagar' | 'cobrar' | 'banco'
  const [qrMonto, setQrMonto] = useState('120');
  const [qrGlosa, setQrGlosa] = useState('Pago Comercio Sumaq');
  const [bancoDestino, setBancoDestino] = useState(BANCOS_BOLIVIA[0]);
  const [cuentaBanco, setCuentaBanco] = useState('');
  const [titularBanco, setTitularBanco] = useState('');
  const [montoBanco, setMontoBanco] = useState('');

  // Servicios y recargas
  const [servicioSel, setServicioSel] = useState('DELAPAZ (Luz La Paz)');
  const [codigoCliente, setCodigoCliente] = useState('4589210');
  const [montoServicio, setMontoServicio] = useState('135');
  const [operadora, setOperadora] = useState('Entel');
  const [numCelular, setNumCelular] = useState('71548920');
  const [montoRecarga, setMontoRecarga] = useState('30');

  // Créditos
  const [modCredito, setModCredito] = useState('cooperativa');
  const [montoCred, setMontoCred] = useState(2000);
  const [plazoAnios, setPlazoAnios] = useState(2);
  const [tasaP2P, setTasaP2P] = useState(8.0);
  const [detalleCred, setDetalleCred] = useState('');

  // Pasanaku
  const [nuevoPasaNombre, setNuevoPasaNombre] = useState('');
  const [nuevoPasaMoneda, setNuevoPasaMoneda] = useState('Bs');
  const [nuevoPasaCuota, setNuevoPasaCuota] = useState('300');
  const [nuevoPasaMax, setNuevoPasaMax] = useState('5');

  // Admin reparto anual
  const [utilidadAnual, setUtilidadAnual] = useState('25000');

  const socioActual = socios.find((s) => s.id === activeSocioId) || socios[0];
  const cupoMaximoCredito = socioActual.aporteBs * 3;
  const totalAportesCoop = socios.reduce((acc, s) => acc + s.aporteBs, 0);

  const registrarMov = (socioId, tipo, monto, positivo) => {
    setMovimientos((prev) => [
      {
        id: Date.now().toString(),
        socioId,
        tipo,
        monto,
        fecha: 'Ahora',
        positivo,
      },
      ...prev,
    ]);
  };

  // --- ACCIONES ---
  const ejecutarDeposito = () => {
    const val = parseFloat(montoDeposito);
    if (!val || val <= 0) return;
    setSocios((prev) =>
      prev.map((s) =>
        s.id === socioActual.id
          ? {
              ...s,
              saldoBs: modalDeposito === 'Bs' ? s.saldoBs + val : s.saldoBs,
              saldoUsdt:
                modalDeposito === 'USDT' ? s.saldoUsdt + val : s.saldoUsdt,
            }
          : s
      )
    );
    registrarMov(
      socioActual.id,
      `Depósito Billetera ${modalDeposito}`,
      `+ ${modalDeposito === 'Bs' ? 'Bs ' : ''}${val.toFixed(2)}${
        modalDeposito === 'USDT' ? ' USDT' : ''
      }`,
      true
    );
    showToast(`Depósito de ${val} ${modalDeposito} acreditado`);
    setMontoDeposito('');
    setModalDeposito(null);
  };

  const ejecutarTransferenciaInterna = () => {
    const val = parseFloat(montoTransf);
    if (!val || val <= 0) return;
    if (modalTransferir === 'Bs' && socioActual.saldoBs < val)
      return showToast('Saldo insuficiente en Bs');
    if (modalTransferir === 'USDT' && socioActual.saldoUsdt < val)
      return showToast('Saldo insuficiente en USDT');
    const destino = socios.find((s) => s.id === destinoSocioId);
    if (!destino) return;

    setSocios((prev) =>
      prev.map((s) => {
        if (s.id === socioActual.id) {
          return {
            ...s,
            saldoBs: modalTransferir === 'Bs' ? s.saldoBs - val : s.saldoBs,
            saldoUsdt:
              modalTransferir === 'USDT' ? s.saldoUsdt - val : s.saldoUsdt,
          };
        }
        if (s.id === destino.id) {
          return {
            ...s,
            saldoBs: modalTransferir === 'Bs' ? s.saldoBs + val : s.saldoBs,
            saldoUsdt:
              modalTransferir === 'USDT' ? s.saldoUsdt + val : s.saldoUsdt,
          };
        }
        return s;
      })
    );
    registrarMov(
      socioActual.id,
      `Envío a ${destino.nombre}`,
      `- ${val.toFixed(2)} ${modalTransferir}`,
      false
    );
    registrarMov(
      destino.id,
      `Recibido de ${socioActual.nombre}`,
      `+ ${val.toFixed(2)} ${modalTransferir}`,
      true
    );
    showToast(`Transferencia enviada a ${destino.nombre}`);
    setMontoTransf('');
    setModalTransferir(null);
  };

  const ejecutarConversion = () => {
    const val = parseFloat(convMonto);
    if (!val || val <= 0) return;
    if (convDir === 'BS_TO_USDT') {
      if (socioActual.saldoBs < val)
        return showToast('Saldo insuficiente en Bs');
      const usdtObtenidos = val / tcVenta;
      setSocios((prev) =>
        prev.map((s) =>
          s.id === socioActual.id
            ? {
                ...s,
                saldoBs: s.saldoBs - val,
                saldoUsdt: s.saldoUsdt + usdtObtenidos,
              }
            : s
        )
      );
      registrarMov(
        socioActual.id,
        `Conversión Bs → USDT`,
        `+ ${usdtObtenidos.toFixed(2)} USDT`,
        true
      );
      showToast(`Convertiste Bs ${val} a ${usdtObtenidos.toFixed(2)} USDT`);
    } else {
      if (socioActual.saldoUsdt < val)
        return showToast('Saldo insuficiente en USDT');
      const bsObtenidos = val * tcCompra;
      setSocios((prev) =>
        prev.map((s) =>
          s.id === socioActual.id
            ? {
                ...s,
                saldoUsdt: s.saldoUsdt - val,
                saldoBs: s.saldoBs + bsObtenidos,
              }
            : s
        )
      );
      registrarMov(
        socioActual.id,
        `Conversión USDT → Bs`,
        `+ Bs ${bsObtenidos.toFixed(2)}`,
        true
      );
      showToast(`Convertiste ${val} USDT a Bs ${bsObtenidos.toFixed(2)}`);
    }
    setConvMonto('');
  };

  const incrementarAporte = () => {
    const val = parseFloat(nuevoAporte);
    if (!val || val < 100) return showToast('El aporte mínimo es de Bs 100');
    if (socioActual.saldoBs < val) return showToast('Saldo insuficiente en Bs');
    setSocios((prev) =>
      prev.map((s) =>
        s.id === socioActual.id
          ? { ...s, saldoBs: s.saldoBs - val, aporteBs: s.aporteBs + val }
          : s
      )
    );
    registrarMov(
      socioActual.id,
      'Incremento Aporte Social',
      `- Bs ${val.toFixed(2)}`,
      false
    );
    showToast(`Aporte social aumentado en Bs ${val}. Tu cupo 3x subió.`);
    setNuevoAporte('');
  };

  const pagarQR = () => {
    const val = parseFloat(qrMonto);
    if (!val || val <= 0 || socioActual.saldoBs < val)
      return showToast('Saldo insuficiente en Bs');
    setSocios((prev) =>
      prev.map((s) =>
        s.id === socioActual.id ? { ...s, saldoBs: s.saldoBs - val } : s
      )
    );
    registrarMov(
      socioActual.id,
      `Pago QR: ${qrGlosa}`,
      `- Bs ${val.toFixed(2)}`,
      false
    );
    showToast(`Pago QR de Bs ${val.toFixed(2)} realizado con éxito`);
  };

  const transferirOtroBanco = () => {
    const val = parseFloat(montoBanco);
    if (!val || val <= 0 || !cuentaBanco || !titularBanco)
      return showToast('Completa los datos bancarios');
    if (socioActual.saldoBs < val) return showToast('Saldo insuficiente en Bs');
    setSocios((prev) =>
      prev.map((s) =>
        s.id === socioActual.id ? { ...s, saldoBs: s.saldoBs - val } : s
      )
    );
    registrarMov(
      socioActual.id,
      `ACH ${bancoDestino} (${titularBanco})`,
      `- Bs ${val.toFixed(2)}`,
      false
    );
    showToast(`Transferencia ACH enviada a ${bancoDestino}`);
    setMontoBanco('');
  };

  const pagarServicio = () => {
    const val = parseFloat(montoServicio);
    if (!val || val <= 0 || socioActual.saldoBs < val)
      return showToast('Saldo insuficiente en Bs');
    setSocios((prev) =>
      prev.map((s) =>
        s.id === socioActual.id ? { ...s, saldoBs: s.saldoBs - val } : s
      )
    );
    registrarMov(
      socioActual.id,
      `Servicio ${servicioSel}`,
      `- Bs ${val.toFixed(2)}`,
      false
    );
    showToast(`Factura de ${servicioSel} pagada`);
  };

  const recargarMovil = () => {
    const val = parseFloat(montoRecarga);
    if (!val || val <= 0 || socioActual.saldoBs < val)
      return showToast('Saldo insuficiente en Bs');
    setSocios((prev) =>
      prev.map((s) =>
        s.id === socioActual.id ? { ...s, saldoBs: s.saldoBs - val } : s
      )
    );
    registrarMov(
      socioActual.id,
      `Recarga ${operadora} (${numCelular})`,
      `- Bs ${val.toFixed(2)}`,
      false
    );
    showToast(`Recarga de Bs ${val} enviada al ${numCelular}`);
  };

  const solicitarCredito = () => {
    if (modCredito === 'cooperativa' && montoCred > cupoMaximoCredito) {
      return showToast(`Supera tu cupo máximo 3x (Bs ${cupoMaximoCredito})`);
    }
    const meses = plazoAnios * 12;
    const tasaAplicada =
      modCredito === 'cooperativa' ? 11.0 : parseFloat(tasaP2P);
    const comision = modCredito === 'emprendedor_p2p' ? 1.5 : 0;
    const r = (tasaAplicada + comision) / 100 / 12;
    const cuota = (montoCred * r) / (1 - Math.pow(1 + r, -meses));

    const nuevo = {
      id: `c-${Date.now()}`,
      socioId: socioActual.id,
      socioNombre: socioActual.nombre,
      modalidad: modCredito,
      montoBs: montoCred,
      tasa: tasaAplicada,
      comisionAdmin: comision,
      plazoMeses: meses,
      cuotaBs: cuota,
      detalle:
        detalleCred ||
        (modCredito === 'cooperativa'
          ? 'Crédito Personal 3x'
          : 'Emprendimiento P2P'),
      estado: 'pendiente',
    };
    setCreditos([nuevo, ...creditos]);
    showToast('Solicitud de crédito enviada a aprobación');
    setDetalleCred('');
  };

  const aprobarCredito = (cred) => {
    setCreditos((prev) =>
      prev.map((c) => (c.id === cred.id ? { ...c, estado: 'activo' } : c))
    );
    setSocios((prev) =>
      prev.map((s) =>
        s.id === cred.socioId ? { ...s, saldoBs: s.saldoBs + cred.montoBs } : s
      )
    );
    registrarMov(
      cred.socioId,
      `Desembolso Crédito (${
        cred.modalidad === 'cooperativa' ? '11%' : 'P2P'
      })`,
      `+ Bs ${cred.montoBs.toFixed(2)}`,
      true
    );
    showToast(
      `Crédito de Bs ${cred.montoBs} desembolsado a ${cred.socioNombre}`
    );
  };

  const crearPasanaku = () => {
    if (!nuevoPasaNombre) return showToast('Ingresa un nombre para el grupo');
    const cuotaNum = parseFloat(nuevoPasaCuota) || 200;
    const nuevoGrupo = {
      id: `p-${Date.now()}`,
      nombre: nuevoPasaNombre,
      moneda: nuevoPasaMoneda,
      cuota: cuotaNum,
      maxIntegrantes: parseInt(nuevoPasaMax) || 4,
      rondaActual: 1,
      beneficiarioTurno: socioActual.nombre,
      participantes: [
        {
          socioId: socioActual.id,
          nombre: socioActual.nombre,
          turno: 1,
          pagado: false,
        },
      ],
    };
    setPasanakus([nuevoGrupo, ...pasanakus]);
    setNuevoPasaNombre('');
    showToast('Grupo de Pasanaku creado');
  };

  const unirsePasanaku = (grupo) => {
    if (grupo.participantes.some((p) => p.socioId === socioActual.id)) return;
    if (grupo.participantes.length >= grupo.maxIntegrantes)
      return showToast('Grupo lleno');
    setPasanakus((prev) =>
      prev.map((g) =>
        g.id === grupo.id
          ? {
              ...g,
              participantes: [
                ...g.participantes,
                {
                  socioId: socioActual.id,
                  nombre: socioActual.nombre,
                  turno: g.participantes.length + 1,
                  pagado: false,
                },
              ],
            }
          : g
      )
    );
    showToast(`Te uniste a ${grupo.nombre}`);
  };

  const pagarCuotaPasanaku = (grupo) => {
    const saldoDisp =
      grupo.moneda === 'Bs' ? socioActual.saldoBs : socioActual.saldoUsdt;
    if (saldoDisp < grupo.cuota)
      return showToast(`Saldo insuficiente en ${grupo.moneda}`);

    setSocios((prev) =>
      prev.map((s) =>
        s.id === socioActual.id
          ? {
              ...s,
              saldoBs:
                grupo.moneda === 'Bs' ? s.saldoBs - grupo.cuota : s.saldoBs,
              saldoUsdt:
                grupo.moneda === 'USDT'
                  ? s.saldoUsdt - grupo.cuota
                  : s.saldoUsdt,
            }
          : s
      )
    );
    setPasanakus((prev) =>
      prev.map((g) =>
        g.id === grupo.id
          ? {
              ...g,
              participantes: g.participantes.map((p) =>
                p.socioId === socioActual.id ? { ...p, pagado: true } : p
              ),
            }
          : g
      )
    );
    registrarMov(
      socioActual.id,
      `Cuota Pasanaku: ${grupo.nombre}`,
      `- ${grupo.cuota} ${grupo.moneda}`,
      false
    );
    showToast(`Cuota de ${grupo.cuota} ${grupo.moneda} aportada al pozo`);
  };

  const distribuirPozoPasanaku = (grupo) => {
    const pozoTotal = grupo.cuota * grupo.participantes.length;
    const receptor =
      grupo.participantes.find((p) => p.turno === grupo.rondaActual) ||
      grupo.participantes[0];
    if (!receptor) return;

    setSocios((prev) =>
      prev.map((s) =>
        s.id === receptor.socioId
          ? {
              ...s,
              saldoBs:
                grupo.moneda === 'Bs' ? s.saldoBs + pozoTotal : s.saldoBs,
              saldoUsdt:
                grupo.moneda === 'USDT' ? s.saldoUsdt + pozoTotal : s.saldoUsdt,
            }
          : s
      )
    );
    const sigRonda =
      grupo.rondaActual >= grupo.participantes.length
        ? 1
        : grupo.rondaActual + 1;
    const sigBenef =
      grupo.participantes.find((p) => p.turno === sigRonda)?.nombre ||
      receptor.nombre;

    setPasanakus((prev) =>
      prev.map((g) =>
        g.id === grupo.id
          ? {
              ...g,
              rondaActual: sigRonda,
              beneficiarioTurno: sigBenef,
              participantes: g.participantes.map((p) => ({
                ...p,
                pagado: false,
              })),
            }
          : g
      )
    );
    registrarMov(
      receptor.socioId,
      `Pozo Pasanaku recibido (${grupo.nombre})`,
      `+ ${pozoTotal} ${grupo.moneda}`,
      true
    );
    showToast(
      `Pozo de ${pozoTotal} ${grupo.moneda} entregado a ${receptor.nombre}`
    );
  };

  const ejecutarRepartoAnual = () => {
    const util = parseFloat(utilidadAnual);
    if (!util || util <= 0 || totalAportesCoop <= 0) return;

    setSocios((prev) =>
      prev.map((s) => {
        const proporcion = s.aporteBs / totalAportesCoop;
        const ganancia = util * proporcion;
        registrarMov(
          s.id,
          `Excedentes Anuales (${(proporcion * 100).toFixed(1)}%)`,
          `+ Bs ${ganancia.toFixed(2)}`,
          true
        );
        return { ...s, saldoBs: s.saldoBs + ganancia };
      })
    );
    showToast(`¡Utilidades de Bs ${util} distribuidas proporcionalmente!`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100/90 via-fuchsia-50/80 to-indigo-100/90 text-slate-800 pb-16">
      {/* NOTIFICACIÓN FLOTANTE */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-purple-900 text-white px-5 py-3 rounded-2xl shadow-xl flex items-center gap-2.5 animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-fuchsia-300" />
          <span className="text-sm font-medium">{toast}</span>
        </div>
      )}

      {/* BARRA SUPERIOR */}
      <header className="bg-gradient-to-r from-purple-950 via-purple-900 to-fuchsia-900 text-white shadow-lg sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-fuchsia-500 to-purple-400 flex items-center justify-center font-black text-xl shadow-md">
              S
            </div>
            <div>
              <h1 className="font-bold text-lg tracking-tight leading-none">
                Sumaq
              </h1>
              <p className="text-xs text-purple-200">
                Cooperativa Digital • Bolivia
              </p>
            </div>
          </div>

          {/* SELECTOR DE SOCIO Y ROL */}
          <div className="flex items-center gap-2 flex-wrap">
            {rol === 'socio' && (
              <select
                value={activeSocioId}
                onChange={(e) => setActiveSocioId(e.target.value)}
                className="bg-purple-800/80 border border-purple-600 text-white text-xs rounded-xl px-3 py-2 focus:outline-none"
              >
                {socios.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.nombre} ({s.codigo})
                  </option>
                ))}
              </select>
            )}

            <div className="bg-purple-950/80 p-1 rounded-xl border border-purple-700 flex text-xs font-semibold">
              <button
                onClick={() => setRol('socio')}
                className={`px-3 py-1.5 rounded-lg transition ${
                  rol === 'socio'
                    ? 'bg-fuchsia-600 text-white shadow'
                    : 'text-purple-200 hover:text-white'
                }`}
              >
                Vista Socio
              </button>
              <button
                onClick={() => setRol('admin')}
                className={`px-3 py-1.5 rounded-lg transition ${
                  rol === 'admin'
                    ? 'bg-fuchsia-600 text-white shadow'
                    : 'text-purple-200 hover:text-white'
                }`}
              >
                Vista Admin
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* CONTENIDO PRINCIPAL */}
      <main className="max-w-6xl mx-auto px-4 pt-6">
        {rol === 'socio' ? (
          <>
            {/* NAVEGACIÓN DE PESTAÑAS SOCIO */}
            <nav className="flex gap-2 overflow-x-auto pb-3 mb-5 no-scrollbar">
              {[
                { id: 'billetera', label: 'Mis Cuentas', icon: Wallet },
                { id: 'qr', label: 'QR y Otros Bancos', icon: QrCode },
                {
                  id: 'servicios',
                  label: 'Servicios y Recargas',
                  icon: Smartphone,
                },
                { id: 'creditos', label: 'Créditos 3x & P2P', icon: Landmark },
                { id: 'pasanaku', label: 'Pasanaku Digital', icon: Users },
              ].map((item) => {
                const Icon = item.icon;
                const active = tab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setTab(item.id)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-semibold whitespace-nowrap transition shadow-sm ${
                      active
                        ? 'bg-gradient-to-r from-purple-700 to-fuchsia-600 text-white shadow-purple-300'
                        : 'bg-white/85 text-purple-900 hover:bg-white border border-purple-200/70'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </button>
                );
              })}
            </nav>

            {/* PESTAÑA 1: MIS CUENTAS */}
            {tab === 'billetera' && (
              <div className="space-y-6">
                {/* TARJETAS BIMONEDA CON BOTONES TRANSFERIR Y DEPOSITAR */}
                <div className="grid md:grid-cols-2 gap-5">
                  {/* BILLETERA BS */}
                  <div className="rounded-3xl p-6 bg-gradient-to-br from-purple-800 via-purple-700 to-indigo-800 text-white shadow-xl relative overflow-hidden">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <span className="text-xs uppercase tracking-wider text-purple-200 font-semibold">
                          Caja de Ahorro Nacional
                        </span>
                        <h2 className="text-3xl font-extrabold mt-1">
                          Bs{' '}
                          {socioActual.saldoBs.toLocaleString('es-BO', {
                            minimumFractionDigits: 2,
                          })}
                        </h2>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-white/15 text-xs font-bold">
                        BOB
                      </span>
                    </div>
                    <p className="text-xs text-purple-200 mb-5">
                      Titular: {socioActual.nombre} • {socioActual.ciudad}
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        onClick={() => setModalTransferir('Bs')}
                        className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-white text-purple-900 font-bold text-sm hover:bg-purple-50 transition shadow"
                      >
                        <ArrowUpRight className="w-4 h-4" /> Transferir
                      </button>
                      <button
                        onClick={() => setModalDeposito('Bs')}
                        className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-purple-950/60 border border-purple-400/40 text-white font-bold text-sm hover:bg-purple-950/80 transition"
                      >
                        <ArrowDownLeft className="w-4 h-4" /> Depositar
                      </button>
                    </div>
                  </div>

                  {/* BILLETERA USDT */}
                  <div className="rounded-3xl p-6 bg-gradient-to-br from-fuchsia-800 via-purple-800 to-purple-950 text-white shadow-xl relative overflow-hidden">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <span className="text-xs uppercase tracking-wider text-fuchsia-200 font-semibold">
                          Billetera Digital Dólar
                        </span>
                        <h2 className="text-3xl font-extrabold mt-1">
                          {socioActual.saldoUsdt.toLocaleString('en-US', {
                            minimumFractionDigits: 2,
                          })}{' '}
                          USDT
                        </h2>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-fuchsia-400/20 text-fuchsia-200 text-xs font-bold">
                        TRC-20 / BEP-20
                      </span>
                    </div>
                    <p className="text-xs text-fuchsia-200 mb-5">
                      Equivalente aprox: Bs{' '}
                      {(socioActual.saldoUsdt * tcCompra).toFixed(2)}
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        onClick={() => setModalTransferir('USDT')}
                        className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-white text-purple-900 font-bold text-sm hover:bg-purple-50 transition shadow"
                      >
                        <ArrowUpRight className="w-4 h-4" /> Transferir
                      </button>
                      <button
                        onClick={() => setModalDeposito('USDT')}
                        className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-fuchsia-950/60 border border-fuchsia-400/40 text-white font-bold text-sm hover:bg-fuchsia-950/80 transition"
                      >
                        <ArrowDownLeft className="w-4 h-4" /> Depositar
                      </button>
                    </div>
                  </div>
                </div>

                {/* CONVERSOR BIMONEDA & CAPITAL SOCIAL */}
                <div className="grid md:grid-cols-2 gap-5">
                  {/* CONVERSOR */}
                  <div className="bg-white/90 backdrop-blur rounded-3xl p-6 border border-purple-200/80 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-bold text-purple-950 flex items-center gap-2">
                        <ArrowRightLeft className="w-5 h-5 text-fuchsia-600" />{' '}
                        Conversión Interna
                      </h3>
                      <span className="text-xs bg-purple-100 text-purple-800 px-2.5 py-1 rounded-lg font-medium">
                        Compra {tcCompra} | Venta {tcVenta}
                      </span>
                    </div>
                    <div className="flex gap-2 mb-3">
                      <button
                        onClick={() => setConvDir('BS_TO_USDT')}
                        className={`flex-1 py-2 rounded-xl text-xs font-bold border ${
                          convDir === 'BS_TO_USDT'
                            ? 'bg-purple-700 text-white border-purple-700'
                            : 'bg-purple-50 text-purple-800 border-purple-200'
                        }`}
                      >
                        Bs → USDT
                      </button>
                      <button
                        onClick={() => setConvDir('USDT_TO_BS')}
                        className={`flex-1 py-2 rounded-xl text-xs font-bold border ${
                          convDir === 'USDT_TO_BS'
                            ? 'bg-purple-700 text-white border-purple-700'
                            : 'bg-purple-50 text-purple-800 border-purple-200'
                        }`}
                      >
                        USDT → Bs
                      </button>
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="number"
                        value={convMonto}
                        onChange={(e) => setConvMonto(e.target.value)}
                        placeholder={
                          convDir === 'BS_TO_USDT'
                            ? 'Monto en Bs'
                            : 'Monto en USDT'
                        }
                        className="flex-1 rounded-xl border border-purple-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                      />
                      <button
                        onClick={ejecutarConversion}
                        className="bg-gradient-to-r from-purple-700 to-fuchsia-600 text-white font-bold px-5 py-2.5 rounded-xl text-sm hover:opacity-95"
                      >
                        Convertir
                      </button>
                    </div>
                  </div>

                  {/* APORTES SOCIALES */}
                  <div className="bg-white/90 backdrop-blur rounded-3xl p-6 border border-purple-200/80 shadow-sm">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-bold text-purple-950 flex items-center gap-2">
                        <PiggyBank className="w-5 h-5 text-purple-700" />{' '}
                        Capital Social (Aportes)
                      </h3>
                      <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-lg">
                        Cupo Crédito 3x: Bs {cupoMaximoCredito.toLocaleString()}
                      </span>
                    </div>
                    <p className="text-2xl font-extrabold text-purple-900 mb-1">
                      Bs{' '}
                      {socioActual.aporteBs.toLocaleString('es-BO', {
                        minimumFractionDigits: 2,
                      })}
                    </p>
                    <p className="text-xs text-slate-500 mb-3">
                      Participación del{' '}
                      {(
                        (socioActual.aporteBs / totalAportesCoop) *
                        100
                      ).toFixed(1)}
                      % en excedentes anuales.
                    </p>
                    <div className="flex gap-2">
                      <input
                        type="number"
                        value={nuevoAporte}
                        onChange={(e) => setNuevoAporte(e.target.value)}
                        placeholder="Mínimo Bs 100"
                        className="flex-1 rounded-xl border border-purple-200 px-3.5 py-2 text-sm"
                      />
                      <button
                        onClick={incrementarAporte}
                        className="bg-purple-900 text-white font-bold px-4 py-2 rounded-xl text-sm hover:bg-purple-800"
                      >
                        + Aportar
                      </button>
                    </div>
                  </div>
                </div>

                {/* MOVIMIENTOS RECIENTES */}
                <div className="bg-white/90 backdrop-blur rounded-3xl p-6 border border-purple-200/80 shadow-sm">
                  <h3 className="font-bold text-purple-950 mb-4">
                    Últimos Movimientos
                  </h3>
                  <div className="divide-y divide-purple-100">
                    {movimientos
                      .filter((m) => m.socioId === socioActual.id)
                      .map((m) => (
                        <div
                          key={m.id}
                          className="py-3 flex items-center justify-between"
                        >
                          <div>
                            <p className="text-sm font-semibold text-slate-800">
                              {m.tipo}
                            </p>
                            <p className="text-xs text-slate-400">{m.fecha}</p>
                          </div>
                          <span
                            className={`text-sm font-bold ${
                              m.positivo
                                ? 'text-emerald-600'
                                : 'text-purple-900'
                            }`}
                          >
                            {m.monto}
                          </span>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            )}

            {/* PESTAÑA 2: QR Y OTROS BANCOS */}
            {tab === 'qr' && (
              <div className="bg-white/90 backdrop-blur rounded-3xl p-6 border border-purple-200/80 shadow-sm max-w-2xl mx-auto">
                <div className="flex gap-2 mb-6 bg-purple-100/80 p-1.5 rounded-2xl">
                  {[
                    { id: 'pagar', label: 'Pagar con QR' },
                    { id: 'cobrar', label: 'Generar mi QR' },
                    { id: 'banco', label: 'Otros Bancos (ACH)' },
                  ].map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setQrTab(t.id)}
                      className={`flex-1 py-2 rounded-xl text-xs font-bold transition ${
                        qrTab === t.id
                          ? 'bg-purple-800 text-white shadow'
                          : 'text-purple-800'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                {qrTab === 'pagar' && (
                  <div className="space-y-4">
                    <div className="p-4 rounded-2xl bg-purple-50 border border-dashed border-purple-300 text-center">
                      <QrCode className="w-12 h-12 text-purple-700 mx-auto mb-2" />
                      <p className="text-sm font-bold text-purple-900">
                        Lector QR Simple Bolivia
                      </p>
                      <p className="text-xs text-slate-500">
                        Simula el escaneo ingresando el monto y comercio
                      </p>
                    </div>
                    <div>
                      <label className="text-xs font-bold text-purple-900">
                        Comercio / Destinatario
                      </label>
                      <input
                        value={qrGlosa}
                        onChange={(e) => setQrGlosa(e.target.value)}
                        className="w-full mt-1 rounded-xl border border-purple-200 px-3.5 py-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-purple-900">
                        Monto a pagar (Bs)
                      </label>
                      <input
                        type="number"
                        value={qrMonto}
                        onChange={(e) => setQrMonto(e.target.value)}
                        className="w-full mt-1 rounded-xl border border-purple-200 px-3.5 py-2.5 text-sm font-bold"
                      />
                    </div>
                    <SlideToConfirm
                      label="Desliza para pagar con QR"
                      onConfirm={pagarQR}
                    />
                  </div>
                )}

                {qrTab === 'cobrar' && (
                  <div className="text-center space-y-4 py-4">
                    <div className="w-48 h-48 mx-auto bg-white p-4 rounded-3xl border-2 border-purple-600 shadow-md flex flex-col items-center justify-center">
                      <QrCode className="w-32 h-32 text-purple-900" />
                      <span className="text-[10px] font-bold text-purple-700 mt-1">
                        SUMAQ QR • {socioActual.codigo}
                      </span>
                    </div>
                    <p className="font-bold text-purple-950">
                      {socioActual.nombre}
                    </p>
                    <p className="text-xs text-slate-500">
                      Comparte este código para recibir pagos desde cualquier
                      banco de Bolivia.
                    </p>
                  </div>
                )}

                {qrTab === 'banco' && (
                  <div className="space-y-4">
                    <div>
                      <label className="text-xs font-bold text-purple-900">
                        Banco de Destino (Bolivia)
                      </label>
                      <select
                        value={bancoDestino}
                        onChange={(e) => setBancoDestino(e.target.value)}
                        className="w-full mt-1 rounded-xl border border-purple-200 px-3.5 py-2.5 text-sm bg-white"
                      >
                        {BANCOS_BOLIVIA.map((b) => (
                          <option key={b}>{b}</option>
                        ))}
                      </select>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs font-bold text-purple-900">
                          Número de Cuenta
                        </label>
                        <input
                          value={cuentaBanco}
                          onChange={(e) => setCuentaBanco(e.target.value)}
                          placeholder="Ej. 100000248912"
                          className="w-full mt-1 rounded-xl border border-purple-200 px-3.5 py-2.5 text-sm"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-bold text-purple-900">
                          Nombre Titular
                        </label>
                        <input
                          value={titularBanco}
                          onChange={(e) => setTitularBanco(e.target.value)}
                          placeholder="Nombre completo"
                          className="w-full mt-1 rounded-xl border border-purple-200 px-3.5 py-2.5 text-sm"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-bold text-purple-900">
                        Monto a transferir (Bs)
                      </label>
                      <input
                        type="number"
                        value={montoBanco}
                        onChange={(e) => setMontoBanco(e.target.value)}
                        placeholder="0.00"
                        className="w-full mt-1 rounded-xl border border-purple-200 px-3.5 py-2.5 text-sm font-bold"
                      />
                    </div>
                    <SlideToConfirm
                      label="Desliza para enviar transferencia ACH"
                      onConfirm={transferirOtroBanco}
                    />
                  </div>
                )}
              </div>
            )}

            {/* PESTAÑA 3: SERVICIOS Y RECARGAS */}
            {tab === 'servicios' && (
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white/90 backdrop-blur rounded-3xl p-6 border border-purple-200/80 shadow-sm space-y-4">
                  <h3 className="font-bold text-purple-950 flex items-center gap-2">
                    <Zap className="w-5 h-5 text-amber-500" /> Pago de Servicios
                    Básicos
                  </h3>
                  <div>
                    <label className="text-xs font-bold text-purple-900">
                      Empresa / Servicio
                    </label>
                    <select
                      value={servicioSel}
                      onChange={(e) => setServicioSel(e.target.value)}
                      className="w-full mt-1 rounded-xl border border-purple-200 px-3.5 py-2.5 text-sm bg-white"
                    >
                      <option>DELAPAZ (Luz La Paz)</option>
                      <option>CRE (Luz Santa Cruz)</option>
                      <option>ELFEC (Luz Cochabamba)</option>
                      <option>EPSAS (Agua La Paz / El Alto)</option>
                      <option>SAGUAPAC (Agua Santa Cruz)</option>
                      <option>Entel Fibra Hogar</option>
                      <option>Tigo Hogar / Internet</option>
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-bold text-purple-900">
                        Código Cliente / NUS
                      </label>
                      <input
                        value={codigoCliente}
                        onChange={(e) => setCodigoCliente(e.target.value)}
                        className="w-full mt-1 rounded-xl border border-purple-200 px-3.5 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-purple-900">
                        Monto Factura (Bs)
                      </label>
                      <input
                        type="number"
                        value={montoServicio}
                        onChange={(e) => setMontoServicio(e.target.value)}
                        className="w-full mt-1 rounded-xl border border-purple-200 px-3.5 py-2 text-sm font-bold"
                      />
                    </div>
                  </div>
                  <button
                    onClick={pagarServicio}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-700 to-fuchsia-600 text-white font-bold text-sm shadow"
                  >
                    Pagar Servicio Ahora
                  </button>
                </div>

                <div className="bg-white/90 backdrop-blur rounded-3xl p-6 border border-purple-200/80 shadow-sm space-y-4">
                  <h3 className="font-bold text-purple-950 flex items-center gap-2">
                    <Smartphone className="w-5 h-5 text-fuchsia-600" /> Recargas
                    Móviles Bolivia
                  </h3>
                  <div className="grid grid-cols-3 gap-2">
                    {['Entel', 'Tigo', 'Viva'].map((op) => (
                      <button
                        key={op}
                        onClick={() => setOperadora(op)}
                        className={`py-2.5 rounded-xl font-bold text-sm border ${
                          operadora === op
                            ? 'bg-purple-800 text-white border-purple-800'
                            : 'bg-purple-50 text-purple-900 border-purple-200'
                        }`}
                      >
                        {op}
                      </button>
                    ))}
                  </div>
                  <div>
                    <label className="text-xs font-bold text-purple-900">
                      Número de Celular
                    </label>
                    <input
                      value={numCelular}
                      onChange={(e) => setNumCelular(e.target.value)}
                      className="w-full mt-1 rounded-xl border border-purple-200 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div className="flex gap-2">
                    {['10', '20', '30', '50', '100'].map((m) => (
                      <button
                        key={m}
                        onClick={() => setMontoRecarga(m)}
                        className={`flex-1 py-2 rounded-xl text-xs font-bold border ${
                          montoRecarga === m
                            ? 'bg-fuchsia-600 text-white border-fuchsia-600'
                            : 'bg-white text-purple-900 border-purple-200'
                        }`}
                      >
                        Bs {m}
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={recargarMovil}
                    className="w-full py-3 rounded-xl bg-purple-900 text-white font-bold text-sm hover:bg-purple-800"
                  >
                    Recargar Bs {montoRecarga} a {operadora}
                  </button>
                </div>
              </div>
            )}

            {/* PESTAÑA 4: CRÉDITOS 3X Y EMPRENDEDORES P2P */}
            {tab === 'creditos' && (
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white/90 backdrop-blur rounded-3xl p-6 border border-purple-200/80 shadow-sm space-y-4">
                  <h3 className="font-bold text-purple-950">
                    Solicitar Crédito
                  </h3>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setModCredito('cooperativa')}
                      className={`p-3 rounded-2xl text-left border ${
                        modCredito === 'cooperativa'
                          ? 'bg-purple-800 text-white border-purple-800'
                          : 'bg-purple-50 text-purple-900 border-purple-200'
                      }`}
                    >
                      <p className="text-xs font-bold">Promo 3x Aportes</p>
                      <p className="text-[11px] opacity-80">11% anual fijo</p>
                    </button>
                    <button
                      onClick={() => setModCredito('emprendedor_p2p')}
                      className={`p-3 rounded-2xl text-left border ${
                        modCredito === 'emprendedor_p2p'
                          ? 'bg-fuchsia-700 text-white border-fuchsia-700'
                          : 'bg-purple-50 text-purple-900 border-purple-200'
                      }`}
                    >
                      <p className="text-xs font-bold">Emprendedor P2P</p>
                      <p className="text-[11px] opacity-80">
                        Tasa libre + 1.5% admin
                      </p>
                    </button>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-bold text-purple-900 mb-1">
                      <span>Monto: Bs {montoCred.toLocaleString()}</span>
                      {modCredito === 'cooperativa' && (
                        <span>
                          Máx 3x: Bs {cupoMaximoCredito.toLocaleString()}
                        </span>
                      )}
                    </div>
                    <input
                      type="range"
                      min="500"
                      max={
                        modCredito === 'cooperativa'
                          ? Math.max(500, cupoMaximoCredito)
                          : 20000
                      }
                      step="100"
                      value={montoCred}
                      onChange={(e) => setMontoCred(Number(e.target.value))}
                      className="w-full accent-purple-700"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-bold text-purple-900">
                        Plazo (1 a 5 años)
                      </label>
                      <select
                        value={plazoAnios}
                        onChange={(e) => setPlazoAnios(Number(e.target.value))}
                        className="w-full mt-1 rounded-xl border border-purple-200 px-3 py-2 text-sm bg-white"
                      >
                        {[1, 2, 3, 4, 5].map((a) => (
                          <option key={a} value={a}>
                            {a} {a === 1 ? 'año' : 'años'} ({a * 12} meses)
                          </option>
                        ))}
                      </select>
                    </div>
                    {modCredito === 'emprendedor_p2p' && (
                      <div>
                        <label className="text-xs font-bold text-purple-900">
                          Tasa Acordada (%)
                        </label>
                        <input
                          type="number"
                          step="0.5"
                          value={tasaP2P}
                          onChange={(e) => setTasaP2P(e.target.value)}
                          className="w-full mt-1 rounded-xl border border-purple-200 px-3 py-2 text-sm"
                        />
                      </div>
                    )}
                  </div>

                  <input
                    value={detalleCred}
                    onChange={(e) => setDetalleCred(e.target.value)}
                    placeholder="Destino del crédito o proyecto..."
                    className="w-full rounded-xl border border-purple-200 px-3.5 py-2.5 text-sm"
                  />

                  <button
                    onClick={solicitarCredito}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-700 to-fuchsia-600 text-white font-bold text-sm shadow"
                  >
                    Enviar Solicitud de Crédito
                  </button>
                </div>

                <div className="bg-white/90 backdrop-blur rounded-3xl p-6 border border-purple-200/80 shadow-sm space-y-3">
                  <h3 className="font-bold text-purple-950">
                    Mis Créditos y Solicitudes
                  </h3>
                  {creditos.map((c) => (
                    <div
                      key={c.id}
                      className="p-4 rounded-2xl bg-purple-50/80 border border-purple-200/70"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-purple-200 text-purple-900">
                            {c.modalidad === 'cooperativa'
                              ? 'Cooperativa 11%'
                              : `Emprendedor P2P (${c.tasa}% + ${c.comisionAdmin}% admin)`}
                          </span>
                          <p className="font-bold text-purple-950 mt-1">
                            Bs {c.montoBs.toLocaleString()} • {c.socioNombre}
                          </p>
                          <p className="text-xs text-slate-600">{c.detalle}</p>
                        </div>
                        <span
                          className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                            c.estado === 'activo'
                              ? 'bg-emerald-100 text-emerald-700'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {c.estado.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-xs text-purple-800 font-semibold mt-2">
                        Cuota estimada: Bs {c.cuotaBs.toFixed(2)} / mes (
                        {c.plazoMeses} cuotas)
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* PESTAÑA 5: PASANAKU DIGITAL */}
            {tab === 'pasanaku' && (
              <div className="space-y-6">
                <div className="bg-white/90 backdrop-blur rounded-3xl p-6 border border-purple-200/80 shadow-sm">
                  <h3 className="font-bold text-purple-950 mb-4 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-fuchsia-600" /> Crear
                    Nuevo Grupo de Pasanaku
                  </h3>
                  <div className="grid sm:grid-cols-4 gap-3">
                    <input
                      value={nuevoPasaNombre}
                      onChange={(e) => setNuevoPasaNombre(e.target.value)}
                      placeholder="Nombre del grupo"
                      className="sm:col-span-2 rounded-xl border border-purple-200 px-3.5 py-2.5 text-sm"
                    />
                    <select
                      value={nuevoPasaMoneda}
                      onChange={(e) => setNuevoPasaMoneda(e.target.value)}
                      className="rounded-xl border border-purple-200 px-3 py-2.5 text-sm bg-white"
                    >
                      <option value="Bs">Bolivianos (Bs)</option>
                      <option value="USDT">Dólares (USDT)</option>
                    </select>
                    <input
                      type="number"
                      value={nuevoPasaCuota}
                      onChange={(e) => setNuevoPasaCuota(e.target.value)}
                      placeholder="Cuota mensual"
                      className="rounded-xl border border-purple-200 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-2 text-xs text-purple-900 font-semibold">
                      <span>Cupos:</span>
                      <input
                        type="number"
                        min="3"
                        max="12"
                        value={nuevoPasaMax}
                        onChange={(e) => setNuevoPasaMax(e.target.value)}
                        className="w-16 rounded-lg border border-purple-200 px-2 py-1"
                      />
                    </div>
                    <button
                      onClick={crearPasanaku}
                      className="bg-gradient-to-r from-purple-700 to-fuchsia-600 text-white font-bold px-5 py-2 rounded-xl text-sm"
                    >
                      + Crear Pasanaku
                    </button>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  {pasanakus.map((g) => {
                    const soyMiembro = g.participantes.find(
                      (p) => p.socioId === socioActual.id
                    );
                    const pozoActual = g.cuota * g.participantes.length;
                    return (
                      <div
                        key={g.id}
                        className="bg-white/90 backdrop-blur rounded-3xl p-6 border border-purple-200/80 shadow-sm space-y-4"
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-800">
                              Ronda {g.rondaActual} • Pozo: {pozoActual}{' '}
                              {g.moneda}
                            </span>
                            <h4 className="font-bold text-lg text-purple-950 mt-1">
                              {g.nombre}
                            </h4>
                            <p className="text-xs text-slate-500">
                              Cuota:{' '}
                              <strong>
                                {g.cuota} {g.moneda}/mes
                              </strong>{' '}
                              • Recibe este mes:{' '}
                              <strong className="text-fuchsia-700">
                                {g.beneficiarioTurno}
                              </strong>
                            </p>
                          </div>
                          <span className="text-xs font-bold text-purple-700">
                            {g.participantes.length}/{g.maxIntegrantes} socios
                          </span>
                        </div>

                        <div className="space-y-1.5">
                          {g.participantes.map((p) => (
                            <div
                              key={p.socioId}
                              className="flex items-center justify-between text-xs bg-purple-50/70 px-3 py-2 rounded-xl"
                            >
                              <span>
                                Turno #{p.turno} • <strong>{p.nombre}</strong>
                              </span>
                              <span
                                className={
                                  p.pagado
                                    ? 'text-emerald-600 font-bold'
                                    : 'text-amber-600 font-semibold'
                                }
                              >
                                {p.pagado ? 'Cuota pagada ✓' : 'Pendiente'}
                              </span>
                            </div>
                          ))}
                        </div>

                        <div className="flex gap-2 pt-1">
                          {!soyMiembro ? (
                            <button
                              onClick={() => unirsePasanaku(g)}
                              className="flex-1 py-2.5 rounded-xl bg-purple-800 text-white font-bold text-xs"
                            >
                              Unirme al Grupo
                            </button>
                          ) : (
                            !soyMiembro.pagado && (
                              <button
                                onClick={() => pagarCuotaPasanaku(g)}
                                className="flex-1 py-2.5 rounded-xl bg-fuchsia-600 text-white font-bold text-xs"
                              >
                                Pagar mi Cuota ({g.cuota} {g.moneda})
                              </button>
                            )
                          )}
                          <button
                            onClick={() => distribuirPozoPasanaku(g)}
                            className="py-2.5 px-3 rounded-xl bg-purple-100 text-purple-900 font-bold text-xs hover:bg-purple-200"
                          >
                            Entregar Pozo
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </>
        ) : (
          /* ================= VISTA ADMINISTRADOR ================= */
          <div className="space-y-6">
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="bg-white/90 rounded-3xl p-5 border border-purple-200 shadow-sm">
                <p className="text-xs text-slate-500 font-semibold">
                  Capital Social Total
                </p>
                <p className="text-2xl font-extrabold text-purple-950 mt-1">
                  Bs {totalAportesCoop.toLocaleString()}
                </p>
              </div>
              <div className="bg-white/90 rounded-3xl p-5 border border-purple-200 shadow-sm">
                <p className="text-xs text-slate-500 font-semibold">
                  Socios Activos
                </p>
                <p className="text-2xl font-extrabold text-purple-950 mt-1">
                  {socios.length} Socios
                </p>
              </div>
              <div className="bg-white/90 rounded-3xl p-5 border border-purple-200 shadow-sm">
                <p className="text-xs text-slate-500 font-semibold">
                  Tipo de Cambio Interno
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <input
                    type="number"
                    step="0.01"
                    value={tcCompra}
                    onChange={(e) => setTcCompra(Number(e.target.value))}
                    className="w-20 border border-purple-200 rounded-lg px-2 py-1 text-sm font-bold"
                  />
                  <span className="text-xs text-slate-400">/</span>
                  <input
                    type="number"
                    step="0.01"
                    value={tcVenta}
                    onChange={(e) => setTcVenta(Number(e.target.value))}
                    className="w-20 border border-purple-200 rounded-lg px-2 py-1 text-sm font-bold"
                  />
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* APROBACIÓN DE CRÉDITOS */}
              <div className="bg-white/90 rounded-3xl p-6 border border-purple-200 shadow-sm space-y-4">
                <h3 className="font-bold text-purple-950 flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-purple-700" /> Comité de
                  Créditos
                </h3>
                {creditos.map((c) => (
                  <div
                    key={c.id}
                    className="p-4 rounded-2xl bg-purple-50 border border-purple-200 flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="font-bold text-sm text-purple-950">
                        {c.socioNombre} — Bs {c.montoBs.toLocaleString()}
                      </p>
                      <p className="text-xs text-slate-600">
                        {c.modalidad === 'cooperativa'
                          ? 'Tasa 11% anual'
                          : `P2P (${c.tasa}% + 1.5% admin)`}{' '}
                        • {c.plazoMeses} meses
                      </p>
                    </div>
                    {c.estado === 'pendiente' ? (
                      <button
                        onClick={() => aprobarCredito(c)}
                        className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700"
                      >
                        Aprobar y Desembolsar
                      </button>
                    ) : (
                      <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full">
                        Activo
                      </span>
                    )}
                  </div>
                ))}
              </div>

              {/* DISTRIBUCIÓN ANUAL DE EXCEDENTES */}
              <div className="bg-white/90 rounded-3xl p-6 border border-purple-200 shadow-sm space-y-4">
                <h3 className="font-bold text-purple-950 flex items-center gap-2">
                  <Award className="w-5 h-5 text-fuchsia-600" /> Distribución
                  Anual de Ganancias
                </h3>
                <p className="text-xs text-slate-600">
                  Reparte las utilidades netas de la gestión de forma
                  proporcional al capital social aportado por cada socio.
                </p>
                <div>
                  <label className="text-xs font-bold text-purple-900">
                    Utilidad Neta Anual a Distribuir (Bs)
                  </label>
                  <input
                    type="number"
                    value={utilidadAnual}
                    onChange={(e) => setUtilidadAnual(e.target.value)}
                    className="w-full mt-1 rounded-xl border border-purple-200 px-3.5 py-2.5 text-sm font-bold"
                  />
                </div>
                <div className="space-y-1.5 bg-purple-50 p-3 rounded-2xl text-xs">
                  {socios.map((s) => {
                    const pct = s.aporteBs / totalAportesCoop;
                    const montoEst = (parseFloat(utilidadAnual) || 0) * pct;
                    return (
                      <div key={s.id} className="flex justify-between">
                        <span>
                          {s.nombre} ({(pct * 100).toFixed(1)}%)
                        </span>
                        <span className="font-bold text-purple-900">
                          + Bs {montoEst.toFixed(2)}
                        </span>
                      </div>
                    );
                  })}
                </div>
                <button
                  onClick={ejecutarRepartoAnual}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-800 to-fuchsia-600 text-white font-bold text-sm shadow"
                >
                  Ejecutar Reparto Anual en Billeteras
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* MODAL DEPÓSITO RÁPIDO */}
      {modalDeposito && (
        <div className="fixed inset-0 z-50 bg-purple-950/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-purple-950">
                Depositar en Billetera {modalDeposito}
              </h3>
              <button onClick={() => setModalDeposito(null)}>
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>
            <input
              type="number"
              value={montoDeposito}
              onChange={(e) => setMontoDeposito(e.target.value)}
              placeholder={`Monto en ${modalDeposito}`}
              className="w-full rounded-xl border border-purple-200 px-4 py-3 text-base font-bold"
            />
            <button
              onClick={ejecutarDeposito}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-700 to-fuchsia-600 text-white font-bold text-sm"
            >
              Confirmar Abono
            </button>
          </div>
        </div>
      )}

      {/* MODAL TRANSFERENCIA ENTRE SOCIOS CON DESLIZADOR */}
      {modalTransferir && (
        <div className="fixed inset-0 z-50 bg-purple-950/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-purple-950">
                Transferir {modalTransferir} a Socio Sumaq
              </h3>
              <button onClick={() => setModalTransferir(null)}>
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>
            <div>
              <label className="text-xs font-bold text-purple-900">
                Socio Destinatario
              </label>
              <select
                value={destinoSocioId}
                onChange={(e) => setDestinoSocioId(e.target.value)}
                className="w-full mt-1 rounded-xl border border-purple-200 px-3.5 py-2.5 text-sm bg-white"
              >
                {socios
                  .filter((s) => s.id !== socioActual.id)
                  .map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.nombre} ({s.codigo})
                    </option>
                  ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-bold text-purple-900">
                Monto ({modalTransferir})
              </label>
              <input
                type="number"
                value={montoTransf}
                onChange={(e) => setMontoTransf(e.target.value)}
                placeholder="0.00"
                className="w-full mt-1 rounded-xl border border-purple-200 px-3.5 py-2.5 text-base font-bold"
              />
            </div>
            <SlideToConfirm
              label={`Desliza para enviar ${
                montoTransf || '0'
              } ${modalTransferir}`}
              disabled={!montoTransf || parseFloat(montoTransf) <= 0}
              onConfirm={ejecutarTransferenciaInterna}
            />
          </div>
        </div>
      )}
    </div>
  );
}
