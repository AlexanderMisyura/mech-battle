import { Button } from '@ui-sdk/react/button';
import { EvaHexField } from '@/components/evangelion/hex-field';
import { EvaProgress } from '@/components/evangelion/progress';
import { playSfx, setSfxEnabled } from '@/components/evangelion/sfx';
import { useMechaInitial } from './hooks/use-mecha-initial';
import { MechaGraph } from './components/mecha-graph';
import { MechaPerformance } from './components/mecha-performance/mecha-performance';
import { MechaBattleWrapper } from './components/mecha-battle/mecha-battle-wrapper';
// import { detectWebGL } from './utils/detect-webgl';
// import { AlertMessage } from './components/alert-message';
import { Assistant } from './components/assistant';

setSfxEnabled(true);

const webglSupport = /* detectWebGL() */ { supported: false };

function App() {
  const { isLoading, setIsLoading, error, setError, mechas, setMechas } =
    useMechaInitial();

  const ctaTitle = !isLoading && !error && (
    <div className="mb-2 text-balance">
      To start the {/* battle */}game, press the button
    </div>
  );
  const subtitle =
    !isLoading &&
    !error &&
    `then select a move you want to play with on the list`;
  // `then select a mech you want to pilot on the ${webglSupport.supported ? 'map' : 'list'}`;

  return (
    <>
      <EvaHexField
        className="min-h-full h-dvh"
        mode="operation"
        bands="top"
        alarm={{
          line: (
            <>
              {/* {!webglSupport.supported && (
                <AlertMessage
                  messageMain="WEBGL UNAVAILABLE"
                  messageSecondary="Graphical scanner inoperative, text interface is used"
                />
              )} */}
              <p className="text-lg">
                {/* All Mechs are effective against certain models, but vulnerable
                to others. */}
                All moves are effective against one half of the list, but vulnerable to another half.
              </p>
            </>
          ),
          word: !error && mechas.length > 0 && (
            <div className="flex gap-2 p-2 justify-center media max-sm:flex-col">
              <MechaPerformance
                mechas={mechas}
                setMechas={setMechas}
                isLoading={isLoading}
                setIsLoading={setIsLoading}
                error={error}
                setError={setError}
              />
              <MechaGraph isLoading={isLoading} mechas={mechas} />
              <Assistant mechas={mechas} />
            </div>
          ),
        }}
        eyebrow={ctaTitle}
        subtitle={subtitle}
        title={
          error ? (
            <>
              <div className="mb-1">{error}</div>
              <Button
                className="eu-btn pointer-events-auto"
                data-variant="emergency"
                onClick={() => {
                  playSfx('click');
                  setError('');
                }}
              >
                RESET
              </Button>
            </>
          ) : isLoading || !mechas.length ? (
            <EvaProgress
              indeterminate
              size="lg"
              tone="red"
              label={
                <div className="text-2xl text-wrap">
                  {/* CONNECTING NEURAL CORD */}Loading...
                </div>
              }
            />
          ) : (
            <MechaBattleWrapper
              mechas={mechas}
              isWebGLSupported={webglSupport.supported}
            />
          )
        }
        nameplate=/* "MECH BATTLE" */ "ROCK - PAPER - SCISSORS"
      />
    </>
  );
}

export default App;
