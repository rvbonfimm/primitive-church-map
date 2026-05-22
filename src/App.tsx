import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { APIProvider, Map, AdvancedMarker, Polyline, useMap } from '@vis.gl/react-google-maps';
import { ChevronRight, ChevronLeft, BookOpen, MapPin, Play, Square, Calendar, CheckCircle2, Circle, RotateCcw } from 'lucide-react';
import type { Parada } from './data/viagens';
import { generalData } from './data/viagens';
import { useMapStore } from './store/useMapStore';

const estiloContextoHistorico = [
  { featureType: "administrative.country", elementType: "geometry.stroke", stylers: [{ color: "#d5d0c5" }, { visibility: "on" }] },
  { featureType: "administrative.province", elementType: "geometry.stroke", stylers: [{ color: "#d5d0c5" }, { visibility: "on" }] },
  { featureType: "administrative.locality", elementType: "all", stylers: [{ visibility: "off" }] },
  { featureType: "poi", elementType: "all", stylers: [{ visibility: "off" }] },
  { featureType: "roads", elementType: "all", stylers: [{ visibility: "off" }] },
  { featureType: "transit", elementType: "all", stylers: [{ visibility: "off" }] },
  { featureType: "landscape", elementType: "geometry", stylers: [{ color: "#f2efe9" }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#dadbd8" }] }
];

// Interface para as propriedades do componente
interface ControladorDeCameraProps {
  paradas: Parada[];
  ativo: boolean;
}

const CidadesPercorridas = memo(({ paradas, passoAtual }: { paradas: Parada[]; passoAtual: number }) => (
  <div className="space-y-3">
    <div className="text-[11px] font-bold uppercase tracking-wider text-stone-500">Cidades Percorridas</div>
    <div className="space-y-2 border-l-2 border-stone-200 pl-4">
      {paradas.map((parada, index) => {
        const chegouAoFim = passoAtual === paradas.length - 1;
        const concluida = index < passoAtual || (chegouAoFim && index === passoAtual);
        const ativa = index === passoAtual && !concluida;

        return (
          <div key={parada.id} className="relative">
            <span className="absolute -left-5.5 top-1 mx-3">
              {concluida ? (
                <CheckCircle2 size={14} className="text-emerald-600" />
              ) : (
                <Circle size={14} className={ativa ? 'text-amber-700 fill-amber-100' : 'text-stone-300'} />
              )}
            </span>

            <div className={`rounded-md px-2 py-1.5 ${ativa ? 'bg-amber-50 border border-amber-200' : 'bg-stone-50 border border-stone-200'}`}>
              <div className={`text-xs font-semibold ${ativa ? 'text-amber-800' : 'text-stone-700'}`}>{parada.nome}</div>
              <div className="text-[11px] text-stone-500">{parada.data}</div>
            </div>
          </div>
        );
      })}
    </div>
  </div>
));

const SeletorRotas = memo(({
  viagemSelecionada,
  onSelecionarViagem,
}: {
  viagemSelecionada: number;
  onSelecionarViagem: (idx: number) => void;
}) => (
  <div className="space-y-1">
    <label className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-3">Selecionar Rota</label>
    <div className="flex flex-wrap gap-2">
      {generalData.map((v, idx) => {
        const ativa = viagemSelecionada === idx;
        return (
          <button
            key={v.id}
            onClick={() => onSelecionarViagem(idx)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition border ${ativa
              ? 'bg-amber-700 text-white border-amber-700 shadow-sm'
              : 'bg-stone-100 text-stone-700 border-stone-200 hover:bg-stone-200'
              }`}
          >
            {v.titulo}
          </button>
        );
      })}
    </div>
  </div>
));

const ConfiguracoesSimulacao = memo(({
  periodo,
  segundosPorParada,
  onMudarSegundos,
  modoGps,
  onReiniciar,
  onAlternarGps,
  reiniciarDesabilitado,
}: {
  periodo: string;
  segundosPorParada: number;
  onMudarSegundos: (valor: number) => void;
  modoGps: boolean;
  onReiniciar: () => void;
  onAlternarGps: () => void;
  reiniciarDesabilitado: boolean;
}) => (
  <>
    <div className="space-y-1">
      <label className="text-xs font-bold text-stone-400 uppercase tracking-wider mt-6 mr-2">Delay (em segundos):</label>
      <input
        type="number"
        min={0.5}
        step={0.5}
        value={segundosPorParada}
        onChange={(e) => onMudarSegundos(Number(e.target.value) || 0.5)}
        className="w-15 bg-stone-50 border border-stone-200 text-stone-700 text-sm rounded-lg p-1 focus:ring-amber-500 focus:border-amber-500 font-medium"
      />
    </div>

    <div className="flex items-center justify-between pt-2 gap-2">
      <span className="text-xs font-bold uppercase tracking-widest text-amber-700 bg-amber-50 px-2 py-1 rounded">
        {periodo}
      </span>

      <div className="flex items-center gap-2">
        <button
          onClick={onReiniciar}
          disabled={reiniciarDesabilitado}
          className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide transition bg-stone-100 text-stone-600 hover:bg-stone-200 disabled:opacity-40"
        >
          <RotateCcw size={12} /> Reiniciar
        </button>

        <button
          onClick={onAlternarGps}
          className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide transition ${modoGps
            ? 'bg-emerald-600 text-white shadow-sm animate-pulse'
            : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
            }`}
        >
          {modoGps ? (
            <>
              <Square size={12} fill="currentColor" /> Parar GPS
            </>
          ) : (
            <>
              <Play size={12} fill="currentColor" /> Simular GPS
            </>
          )}
        </button>
      </div>
    </div>
  </>
));

const ControladorDeCamera = ({ paradas, ativo }: ControladorDeCameraProps) => {
  const map = useMap();
  const passoAtual = useMapStore((state) => state.passoAtual);

  useEffect(() => {
    if (!ativo) return;
    if (!map || !paradas[passoAtual]) return;
    const localAtual = paradas[passoAtual].coordenadas;
    map.panTo(localAtual);
  }, [ativo, passoAtual, map, paradas]);

  return null;
};

const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || "";
const GOOGLE_MAP_ID = import.meta.env.VITE_GOOGLE_MAP_ID || 'DEMO_MAP_ID';
const CORES_VIAGENS = ['#b45309', '#0f766e', '#1d4ed8'];

export default function App() {
  const {
    viagemSelecionada,
    setViagemSelecionada,
    passoAtual,
    setPassoAtual,
    modoGps,
    setModoGps
  } = useMapStore();

  const dadosViagem = generalData[viagemSelecionada];
  const paradas = dadosViagem.paradas;
  const paradaAtiva = paradas[passoAtual];
  const gpsTimeoutRef = useRef(0);
  const animationFrameRef = useRef<number | null>(null);
  const delayTimeoutRef = useRef(0);
  const ultimoPassoRef = useRef(0);
  const [segundosPorParada, setSegundosPorParada] = useState(3.5);
  const [rotaAnimada, setRotaAnimada] = useState(() => [paradas[0].coordenadas]);
  const [emTransicao, setEmTransicao] = useState(false);
  // const [delayBarAnimando, setDelayBarAnimando] = useState(false);
  const [modoVisaoGeral, setModoVisaoGeral] = useState(true);

  const todasRotas = useMemo(
    () => generalData.map((viagem) => viagem.paradas.map((p) => p.coordenadas)),
    []
  );

  const todasParadas = useMemo(
    () => generalData.flatMap((viagem) => viagem.paradas),
    []
  );

  const corDaViagemSelecionada = CORES_VIAGENS[viagemSelecionada % CORES_VIAGENS.length];

  const delayMudancaMs = 450;

  const limparAnimacaoDelay = useCallback(() => {
    if (delayTimeoutRef.current) {
      clearTimeout(delayTimeoutRef.current);
      delayTimeoutRef.current = 0;
    }

    setEmTransicao(false);
    // setDelayBarAnimando(false);
  }, []);

  const mudarPassoComDelay = useCallback((alvo: number) => {
    if (alvo < 0 || alvo >= paradas.length || alvo === passoAtual || emTransicao) return;

    setEmTransicao(true);
    // setDelayBarAnimando(false);

    // Inicia no frame seguinte para garantir transicao CSS suave de scaleX.
    // requestAnimationFrame(() => {
    //   setDelayBarAnimando(true);
    // });

    delayTimeoutRef.current = window.setTimeout(() => {
      setPassoAtual(alvo);
      setEmTransicao(false);
      // setDelayBarAnimando(false);
      delayTimeoutRef.current = 0;
    }, delayMudancaMs);
  }, [paradas.length, passoAtual, emTransicao, setPassoAtual]);

  const reiniciarJornada = useCallback(() => {
    limparAnimacaoDelay();
    setModoGps(false);
    setPassoAtual(0);
  }, [limparAnimacaoDelay, setModoGps, setPassoAtual]);

  const selecionarViagem = useCallback((idx: number) => {
    limparAnimacaoDelay();
    setViagemSelecionada(idx);
  }, [limparAnimacaoDelay, setViagemSelecionada]);

  const alternarModoGps = useCallback(() => {
    if (modoGps) {
      setModoGps(false);
      return;
    }

    // Ao iniciar o GPS, limpa a visao geral para percorrer apenas a viagem selecionada.
    limparAnimacaoDelay();
    setPassoAtual(0);
    setModoVisaoGeral(false);
    setModoGps(true);
  }, [modoGps, setModoGps, limparAnimacaoDelay, setPassoAtual]);

  const atualizarSegundos = useCallback((valor: number) => {
    setSegundosPorParada(valor);
  }, []);

  useEffect(() => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }

    ultimoPassoRef.current = 0;
    // setRotaAnimada([paradas[0].coordenadas]);
  }, [viagemSelecionada, paradas]);

  useEffect(() => {
    const passoAnteriorAnimacao = ultimoPassoRef.current;
    const destinoAtual = paradas[passoAtual]?.coordenadas;

    if (!destinoAtual) return;

    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }

    if (passoAtual <= passoAnteriorAnimacao || passoAtual - passoAnteriorAnimacao > 1) {
      setRotaAnimada(paradas.slice(0, passoAtual + 1).map((p) => p.coordenadas));
      ultimoPassoRef.current = passoAtual;
      return;
    }

    const origem = paradas[passoAnteriorAnimacao].coordenadas;
    const destino = destinoAtual;
    const base = paradas.slice(0, passoAnteriorAnimacao + 1).map((p) => p.coordenadas);
    const duracaoAnimacao = 1200;
    const inicio = performance.now();

    const animar = (agora: number) => {
      const progresso = Math.min((agora - inicio) / duracaoAnimacao, 1);
      const pontoInterpolado = {
        lat: origem.lat + (destino.lat - origem.lat) * progresso,
        lng: origem.lng + (destino.lng - origem.lng) * progresso,
      };

      setRotaAnimada([...base, pontoInterpolado]);

      if (progresso < 1) {
        animationFrameRef.current = requestAnimationFrame(animar);
      } else {
        setRotaAnimada(paradas.slice(0, passoAtual + 1).map((p) => p.coordenadas));
        animationFrameRef.current = null;
      }
    };

    animationFrameRef.current = requestAnimationFrame(animar);
    ultimoPassoRef.current = passoAtual;
  }, [passoAtual, paradas]);

  // Efeito que controla o avanço do modo GPS sem conflitar com o delay visual.
  useEffect(() => {
    if (!modoGps) {
      if (gpsTimeoutRef.current) clearTimeout(gpsTimeoutRef.current);
      return;
    }

    if (passoAtual >= paradas.length - 1) {
      setModoGps(false);
      return;
    }

    if (emTransicao) {
      return;
    }

    gpsTimeoutRef.current = window.setTimeout(() => {
      mudarPassoComDelay(passoAtual + 1);
    }, Math.max(segundosPorParada, 0.5) * 1000);

    return () => {
      if (gpsTimeoutRef.current) clearTimeout(gpsTimeoutRef.current);
    };
  }, [modoGps, passoAtual, setPassoAtual, setModoGps, paradas.length, segundosPorParada, emTransicao, mudarPassoComDelay]);

  useEffect(() => {
    return () => {
      if (gpsTimeoutRef.current) clearTimeout(gpsTimeoutRef.current);
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
      if (delayTimeoutRef.current) clearTimeout(delayTimeoutRef.current);
    };
  }, []);

  return (
    /* Forçando a tradução dos mapas enviando os parâmetros de linguagem regionais */
    <APIProvider apiKey={GOOGLE_MAPS_API_KEY} language="pt-BR" region="BR">
      <div className="flex flex-col md:flex-row h-screen w-screen bg-stone-100 font-sans overflow-hidden">

        {/* Painel Lateral */}
        <div className="w-full md:w-96 bg-white shadow-2xl z-10 flex flex-col justify-between border-b md:border-b-0 md:border-r border-stone-200">
          <div className="p-6 space-y-4 overflow-y-auto max-h-[calc(100vh-140px)]">
            <div className="flex flex-row gap-3 bg-amber-100 p-1.5 rounded-2xl justify-center">
              <MapPin size={20} className="shrink-0 text-amber-700" />
              <h1 className="text-xl font-thin font-serif text-amber-900 leading-tight">Jornada Igreja Primitiva</h1>
            </div>

            <SeletorRotas viagemSelecionada={viagemSelecionada} onSelecionarViagem={selecionarViagem} />

            <ConfiguracoesSimulacao
              periodo={dadosViagem.periodo}
              segundosPorParada={segundosPorParada}
              onMudarSegundos={atualizarSegundos}
              modoGps={modoGps}
              onReiniciar={reiniciarJornada}
              onAlternarGps={alternarModoGps}
              reiniciarDesabilitado={passoAtual === 0 && !modoGps}
            />

            <hr className="border-stone-200" />

            {/* Conteúdo Dinâmico da Parada com area de layout estavel */}
            <div className="relative min-h-[470px]">
              <div className="absolute inset-0 space-y-4 overflow-y-auto pr-1">
                <div className="space-y-1">
                  <div className="flex items-start gap-2 text-amber-800">
                    <MapPin size={20} className="mt-1 shrink-0" />
                    <h2 className="text-xl font-bold font-serif leading-tight">{paradaAtiva.nome}</h2>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-600 pl-7">
                    <Calendar size={13} />
                    <span>Aproximadamente {paradaAtiva.data}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-stone-500 text-xs pl-7">
                  <BookOpen size={14} />
                  <span className="font-medium bg-stone-100 px-2 py-0.5 rounded">{paradaAtiva.capitulo}</span>
                </div>

                <p className="text-stone-600 leading-relaxed text-sm bg-stone-50 p-4 rounded-lg border border-stone-200">
                  {paradaAtiva.descricao}
                </p>

                <CidadesPercorridas paradas={paradas} passoAtual={passoAtual} />
              </div>
            </div>

            {/* {emTransicao && (
              <div className="space-y-1">
                <div className="text-[11px] font-medium text-stone-500">Ajustando rota...</div>
                <div className="h-1.5 w-full rounded-full bg-stone-200 overflow-hidden">
                  <div
                    className="h-full bg-amber-600 origin-left will-change-transform"
                    style={{
                      transform: `scaleX(${delayBarAnimando ? 1 : 0})`,
                      transition: `transform ${delayMudancaMs}ms linear`,
                    }}
                  />
                </div>
              </div>
            )} */}
          </div>

          {/* Rodapé de Controles Manuais */}
          <div className="p-6 bg-stone-50 border-t border-stone-200 space-y-4">
            <div className="flex items-center justify-between">
              <button
                onClick={() => mudarPassoComDelay(passoAtual - 1)}
                disabled={passoAtual === 0 || modoGps || emTransicao}
                className="p-2 rounded-full bg-white border border-stone-300 text-stone-600 disabled:opacity-30 hover:bg-stone-100 transition"
              >
                <ChevronLeft size={20} />
              </button>

              <span className="text-xs font-semibold text-stone-500">
                Parada {passoAtual + 1} de {paradas.length}
              </span>

              <button
                onClick={() => mudarPassoComDelay(passoAtual + 1)}
                disabled={passoAtual === paradas.length - 1 || modoGps || emTransicao}
                className="p-2 rounded-full bg-amber-700 text-white disabled:opacity-30 hover:bg-amber-800 transition"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            {/* Linha do tempo interativa */}
            <div className="flex gap-1 h-1 w-full bg-stone-200 rounded-full overflow-hidden">
              {paradas.map((_, idx) => (
                <button
                  key={idx}
                  disabled={modoGps || emTransicao}
                  onClick={() => mudarPassoComDelay(idx)}
                  className={`h-full flex-1 transition-all duration-300 ${idx <= passoAtual ? 'bg-amber-700' : 'bg-stone-200'
                    }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Canvas do Mapa */}
        <div className="flex-1 h-full w-full relative">
          <div className="absolute top-4 left-4 z-20 pointer-events-none">
            <div className="space-y-1 rounded-md border border-stone-200 bg-white/95 px-3 py-2 shadow-sm backdrop-blur-sm">
              {generalData.map((viagem, idx) => (
                <div key={viagem.id} className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: CORES_VIAGENS[idx % CORES_VIAGENS.length] }}
                  />
                  <span className="text-xs font-semibold text-stone-700">{viagem.titulo}</span>
                </div>
              ))}
            </div>
          </div>

          <Map
            defaultCenter={paradas[0].coordenadas}
            defaultZoom={6}
            mapId={GOOGLE_MAP_ID}
            defaultMapOptions={{ styles: estiloContextoHistorico }}
            disableDefaultUI={true}
            zoomControl={true}
          >
            <ControladorDeCamera paradas={paradas} ativo={!modoVisaoGeral} />

            {/* Renderização do caminho traçado */}
            {modoVisaoGeral ? (
              <>
                {todasRotas.map((rota, idx) => (
                  <Polyline
                    key={`rota-geral-${idx}`}
                    path={rota}
                    strokeColor={CORES_VIAGENS[idx % CORES_VIAGENS.length]}
                    strokeOpacity={0.9}
                    strokeWeight={3}
                  />
                ))}

                {todasParadas.map((parada) => (
                  <AdvancedMarker
                    key={`geral-${parada.id}`}
                    position={parada.coordenadas}
                    title={`${parada.nome} (${parada.data})`}
                  >
                    <div className="h-2.5 w-2.5 rounded-full border-2 border-white shadow bg-stone-600 opacity-70" />
                  </AdvancedMarker>
                ))}
              </>
            ) : (
              <>
                {rotaAnimada.length > 1 && (
                  <Polyline
                    path={rotaAnimada}
                    strokeColor={corDaViagemSelecionada}
                    strokeOpacity={0.8}
                    strokeWeight={3}
                  />
                )}

                {/* Marcadores geográficos */}
                {paradas.map((parada, index) => (
                  <AdvancedMarker
                    key={parada.id}
                    position={parada.coordenadas}
                    title={`${parada.nome} (${parada.data})`}
                  >
                    <div
                      className={`h-3 w-3 rounded-full border-2 border-white shadow ${index <= passoAtual ? 'bg-amber-700 opacity-100' : 'bg-stone-500 opacity-40'}`}
                    />
                  </AdvancedMarker>
                ))}
              </>
            )}
          </Map>
        </div>
      </div>
    </APIProvider>
  );
}